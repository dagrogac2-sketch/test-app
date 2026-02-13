import type { SVGAttributes } from 'react';

export default function MovieLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
            {/* Film Reel */}
            <circle cx="20" cy="20" r="15" fill="none" stroke="#3b82f6" strokeWidth="3"/>
            <circle cx="20" cy="20" r="8" fill="#3b82f6"/>
            
            {/* Film Strip */}
            <rect x="35" y="10" width="50" height="20" rx="2" fill="#1e293b"/>
            
            {/* Film Holes */}
            <rect x="40" y="14" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="40" y="22" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="50" y="14" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="50" y="22" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="60" y="14" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="60" y="22" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="70" y="14" width="4" height="4" rx="1" fill="#cbd5e1"/>
            <rect x="70" y="22" width="4" height="4" rx="1" fill="#cbd5e1"/>
        </svg>
    );
}