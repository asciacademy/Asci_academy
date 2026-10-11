"use client"

import * as React from "react"
import { SearchInput, type SearchInputProps } from "@/components/ui/search-input"

export interface SearchProps extends SearchInputProps {}

export const Search = React.forwardRef<HTMLInputElement, SearchProps>((props, ref) => {
  return <SearchInput ref={ref} {...props} />
})

Search.displayName = "Search"

export { SearchInput, type SearchInputProps }
