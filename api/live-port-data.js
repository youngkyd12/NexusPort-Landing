import { Pool } from 'pg'

let pool

function getPool() {
  const connectionString =
    process.env.RAILWAY_DATABASE_URL || process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error('Missing RAILWAY_DATABASE_URL environment variable')
  }

  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 3,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 6000,
      ssl: { rejectUnauthorized: false },
    })
  }

  return pool
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' })
  }

  try {
    const db = getPool()

    const [voyagesRes, servicesRes, servicePricesRes, surchargesRes] =
      await Promise.all([
        db.query(`
          SELECT
            ev.id,
            ev.vessel_name AS "vesselName",
            ev.voyage_number AS "voyageNumber",
            COALESCE(sl.short_name, v.operator_name, 'Hãng tàu đối tác') AS "shippingLine",
            COALESCE(sl.full_name, sl.short_name, v.operator_name, 'Hãng tàu đối tác') AS "shippingLineFullName",
            ev.port_of_loading AS "portOfLoading",
            ev.port_of_discharge AS "portOfDischarge",
            ev.etd,
            ev.eta,
            ev.receive_from AS "receiveFrom",
            ev.cy_cutoff AS "cyCutoff",
            ev.vgm_cutoff AS "vgmCutoff",
            ev.si_cutoff AS "siCutoff",
            ev.status,
            ev.departed_at AS "departedAt",
            v.imo_number AS "imoNumber",
            v.capacity_teu AS "capacityTeu",
            ev.created_at AS "createdAt"
          FROM export_voyages ev
          LEFT JOIN shipping_lines sl ON sl.id = ev.shipping_line_id
          LEFT JOIN vessels v ON v.id = ev.vessel_id
          WHERE ev.departed_at IS NULL
            AND LOWER(COALESCE(ev.status, 'scheduled')) NOT IN ('departed', 'cancelled', 'canceled', 'completed', 'closed')
            AND (ev.etd IS NULL OR ev.etd >= NOW())
            AND (ev.cy_cutoff IS NULL OR ev.cy_cutoff >= NOW())
          ORDER BY
            CASE WHEN LOWER(COALESCE(ev.status, '')) IN ('scheduled', 'berthing', 'berthed', 'loading', 'open') THEN 0 ELSE 1 END,
            COALESCE(ev.etd, ev.created_at) ASC
          LIMIT 50
        `),
        db.query(`
          SELECT
            es.id,
            es.code,
            es.name,
            es.description,
            es.direction,
            es.unit,
            es.icon,
            es.conditions,
            es.is_active AS "isActive",
            es.requires_approval AS "requiresApproval",
            es.updated_at AS "updatedAt",
            COALESCE(
              json_agg(
                json_build_object(
                  'id', et.id,
                  'size', et.size,
                  'equipment', et.equipment,
                  'amount', et.amount::numeric,
                  'currency', TRIM(COALESCE(et.currency, 'VND')),
                  'unit', COALESCE(et.unit, es.unit),
                  'effectiveFrom', et.effective_from,
                  'effectiveTo', et.effective_to,
                  'note', et.note
                )
                ORDER BY et.amount ASC
              ) FILTER (WHERE et.id IS NOT NULL AND et.is_active = TRUE),
              '[]'::json
            ) AS tariffs
          FROM eport_services es
          LEFT JOIN eport_tariffs et ON et.service_id = es.id AND et.is_active = TRUE
          GROUP BY es.id
          ORDER BY es.is_active DESC, es.code ASC
        `),
        db.query(`
          SELECT
            id,
            code,
            name,
            cargo_type::text AS "cargoType",
            unit,
            unit_price::numeric AS "unitPrice",
            effective_from AS "effectiveFrom",
            effective_to AS "effectiveTo",
            is_active AS "isActive"
          FROM service_prices
          WHERE is_active = TRUE
          ORDER BY code ASC
          LIMIT 50
        `),
        db.query(`
          SELECT
            id,
            code,
            name,
            cargo_type::text AS "cargoType",
            rate_type AS "rateType",
            amount::numeric AS amount,
            description,
            is_active AS "isActive"
          FROM surcharges
          WHERE is_active = TRUE
          ORDER BY code ASC
          LIMIT 50
        `),
      ])

    const voyages = voyagesRes.rows
    const feeServices = servicesRes.rows
    const servicePrices = servicePricesRes.rows
    const surcharges = surchargesRes.rows

    const shippingLineSet = new Set(
      voyages.map((v) => v.shippingLine).filter(Boolean)
    )
    const activeTariffsCount = feeServices.reduce(
      (sum, svc) => sum + (Array.isArray(svc.tariffs) ? svc.tariffs.length : 0),
      0
    )

    return res.status(200).json({
      success: true,
      source: 'railway',
      fetchedAt: new Date().toISOString(),
      summary: {
        totalVoyages: voyages.length,
        scheduledVoyages: voyages.filter(
          (v) => String(v.status || '').toLowerCase() !== 'departed'
        ).length,
        activeShippingLines: shippingLineSet.size,
        totalFeeServices: feeServices.length,
        activeFeeServices: feeServices.filter((s) => s.isActive).length,
        activeTariffs: activeTariffsCount + servicePrices.length + surcharges.length,
      },
      voyages,
      feeServices,
      servicePrices,
      surcharges,
    })
  } catch (err) {
    console.error('[live-port-data] Railway query failed:', err?.message || err)
    return res.status(503).json({
      success: false,
      message: 'Không thể đồng bộ dữ liệu thời gian thực từ Railway backend.',
      fetchedAt: new Date().toISOString(),
    })
  }
}
