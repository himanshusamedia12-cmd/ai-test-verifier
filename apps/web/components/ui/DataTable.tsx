import EmptyState from "@/components/ui/EmptyState";

type DataTableProps = {
  columns: string[];
  emptyTitle: string;
  emptyDescription: string;
};

export default function DataTable({
  columns,
  emptyTitle,
  emptyDescription,
}: DataTableProps) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-3 py-2 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
        </table>
      </div>
      <div className="mt-4">
        <EmptyState title={emptyTitle} description={emptyDescription} />
      </div>
    </div>
  );
}