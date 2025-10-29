import { SearchBar } from "./SearchButton"
import { FilterMenu } from "./FilterButton"

 interface ToolbarProps {
  onChangeFilters: (filters: any) => void;
  sectionStatus: "history" | "approval";
}
export function Toolbar({ onChangeFilters, sectionStatus }: ToolbarProps) {
  return (
    <div className="flex justify-between items-center gap-4">
      <SearchBar onChangeFilters={onChangeFilters} />
      <FilterMenu onChangeFilters={onChangeFilters} sectionStatus={sectionStatus}/>
    </div>
  )
}
