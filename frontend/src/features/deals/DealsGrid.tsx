import Masonry from 'react-masonry-css';
import type { DealFlight } from '../../types';
import { DealCard } from './DealCard';

interface DealsGridProps {
  deals: DealFlight[];
  onViewDeal?: (deal: DealFlight) => void;
}

const breakpointColumnsObj = {
  default: 4,
  1280: 3,
  1024: 2,
  640: 1,
};

export function DealsGrid({ deals, onViewDeal }: DealsGridProps) {
  if (deals.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-slate-500 text-lg">暂无特价航班</p>
        <p className="text-slate-400 text-sm mt-1">稍后再来看看有新特价</p>
      </div>
    );
  }

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className="my-masonry-grid"
      columnClassName="my-masonry-grid_column"
    >
      {deals.map((deal, index) => (
        <DealCard key={`${deal.flight_no}-${index}`} deal={deal} onView={() => onViewDeal?.(deal)} />
      ))}
    </Masonry>
  );
}
