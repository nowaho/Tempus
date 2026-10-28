
export type StatisticItem = string[] ;

export interface StatisticTableProps {
  headers: string[];
  items: StatisticItem[];
}

export function StatisticTable({headers, items}: StatisticTableProps) {
  return(
    <table className=" w-[400px]">
      <thead>
        <tr className="c-border-b">
          {headers.map((header) => (
            <th key={header}
                className="text-[var(--custom-gray-600)] text-start pb-[5px]">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={index} >
            {item.map((cell) => (
              <td key={cell} className="p-[5px]">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}