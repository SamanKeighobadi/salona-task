import type { Dispatch, SetStateAction } from "react";

interface SearchBoxProps {
  placeholder: string;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}

const SearchBox = (props: SearchBoxProps) => {
  return (
    <input
      type="text"
      placeholder={props.placeholder}
      value={props.search}
      onChange={(e) => props.setSearch(e.target.value)}
      className="input input-primary"
    />
  );
};

export default SearchBox;
