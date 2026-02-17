'use client';
import { UserCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import * as React from 'react';

const adminColors = [
    'text-red-500',
    'text-blue-500',
    'text-green-500',
    'text-yellow-500',
    'text-purple-500',
    'text-pink-500',
    'text-indigo-500',
    'text-teal-500',
];

function hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return hash;
}

export function AdminAttribution({ email }: { email?: string | null }) {
    if (!email) {
        return null;
    }

    const colorIndex = Math.abs(hashCode(email)) % adminColors.length;
    const colorClass = adminColors[colorIndex];

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="flex items-center justify-center">
                        <UserCircle className={cn('h-5 w-5', colorClass)} />
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{email}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
