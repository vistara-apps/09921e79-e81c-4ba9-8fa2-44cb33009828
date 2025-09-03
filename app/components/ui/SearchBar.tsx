'use client';

import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onFiltersOpen: () => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, onFiltersOpen, placeholder = "Search samples..." }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="pl-10"
        />
      </div>
      <Button type="submit" variant="primary">
        Search
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onFiltersOpen}
        className="p-2"
      >
        <Filter className="w-4 h-4" />
      </Button>
    </form>
  );
}
