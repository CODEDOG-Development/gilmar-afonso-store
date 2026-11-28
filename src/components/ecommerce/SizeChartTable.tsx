import type { SizeChart } from '@/types'
import { cn } from '@/utils/cn'

interface SizeChartTableProps {
  chart: SizeChart
  /** Tamanho escolhido pelo cliente: a coluna fica destacada. */
  highlight?: string | null
  className?: string
}

/** Tabela de medidas acessível: <th scope> permite ao leitor de tela dizer "Tórax, tamanho M: 54". */
export function SizeChartTable({ chart, highlight, className }: SizeChartTableProps) {
  const format = (value: number) => value.toLocaleString('pt-BR')
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full min-w-[420px] border-collapse text-sm">
        <caption className="mb-3 text-left text-xs text-muted-foreground">
          Medidas da peça, em centímetros ({chart.unit}).
        </caption>
        <thead>
          <tr className="border-b border-foreground">
            <th scope="col" className="py-3 pr-4 text-left font-semibold">
              Medida
            </th>
            {chart.sizes.map((size) => (
              <th
                key={size}
                scope="col"
                className={cn(
                  'px-2 py-3 text-center font-semibold',
                  size === highlight && 'bg-soft',
                )}
              >
                {size}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row) => (
            <tr key={row.label} className="border-b border-border">
              <th scope="row" className="py-3 pr-4 text-left font-normal text-muted-foreground">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={chart.sizes[index]}
                  className={cn(
                    'px-2 py-3 text-center tabular-nums',
                    chart.sizes[index] === highlight && 'bg-soft font-semibold',
                  )}
                >
                  {format(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
