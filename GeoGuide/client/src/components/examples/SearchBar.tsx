import { useState } from 'react';
import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const [searchValue, setSearchValue] = useState('');
  
  return (
    <div className="p-8 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <SearchBar value={searchValue} onChange={setSearchValue} />
      {searchValue && (
        <p className="mt-4 text-center text-muted-foreground">Searching for: {searchValue}</p>
      )}
    </div>
  );
}
