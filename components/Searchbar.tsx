import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: React.ChangeEventHandler;
}

export default function Searchbar(p: SearchBarProps) {
  return (
    <section className='search-filter'>
      <div className='search'>
        <input type='text' placeholder='Search video, tags, folders...' value={ p.value } onChange={ p.onChange } />
      </div>
    </section>
  );
}
