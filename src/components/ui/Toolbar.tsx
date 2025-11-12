import { SearchBar } from "./SearchButton"
import { FilterMenu } from "./FilterButton"

 interface ToolbarProps {
  onChangeFilters: (filters: any) => void;
}
export function Toolbar({ onChangeFilters }: ToolbarProps) {
  return (
    <div className="flex justify-between items-center gap-4 w-full z-10">
      <SearchBar onChangeFilters={onChangeFilters} />
      <FilterMenu onChangeFilters={onChangeFilters}/>
    </div>
  )
}
