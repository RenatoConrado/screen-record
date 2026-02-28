'use client';
import { cn } from '@/lib/functions/utils';
import { checkIcon } from '@/utils/icons';
import Image from 'next/image';
import { useCallback, useState } from 'react';

function Check({ onOpen }: { onOpen: boolean; }) {
  if (!onOpen)
    return null;
  return <Image src={checkIcon} alt='check' height={16} width={16} />;
}

interface DropdownListProps<T extends string> {
  options: readonly T[];
  selectedOption: T;
  onChange: (option: T) => void;
  children: React.ReactNode;
}

export default function DropdownList<T extends string>(
  { options, selectedOption, onChange, children }: DropdownListProps<T>
) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleSelect = useCallback((option: T) => {
    onChange(option);
    setIsOpen(false);
  }, [onChange]);

  return (
    <div className='relative'>
      <div className='cursor-pointer' onClick={toggleDropdown}>
        {children}
      </div>

      {isOpen && (
        <ul className='dropdown'>
          {options.map(opt =>
            <li
              key={opt}
              onClick={() => handleSelect(opt)}
              className={cn("list-item", {
                "bg-pink-100 text-white": selectedOption === opt,
              })}
            >
              {opt}
              <Check onOpen={opt === selectedOption} />
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
