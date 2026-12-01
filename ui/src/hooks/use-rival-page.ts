import { useState } from "react";

type PagedRival = { competitor: { id: string } };

/**
 * Pages a ranked rival list on the client, so it stays as tall as the chart beside it.
 *
 * A new scope (brand, prompt, period or engines) re-ranks the list, so it opens again on the
 * compared rival's page, or the first. A compared rival that lands on another page, through a
 * link, a history step or a re-rank, is brought into view. Clearing the comparison stays put.
 */
export function useRivalPage<T extends PagedRival>(
  rivals: T[],
  { pageSize, selectedId, scope }: { pageSize: number; selectedId: string; scope: string },
) {
  const selected = rivals.findIndex(({ competitor }) => competitor.id === selectedId);
  const selectedPage = selected < 0 ? null : Math.floor(selected / pageSize) + 1;
  const pageCount = Math.max(1, Math.ceil(rivals.length / pageSize));

  const [state, setState] = useState({ scope, selectedPage, page: selectedPage ?? 1 });

  let page = state.page;
  if (state.scope !== scope) {
    page = selectedPage ?? 1;
  } else if (selectedPage !== null && selectedPage !== state.selectedPage) {
    page = selectedPage;
  }
  if (state.scope !== scope || state.selectedPage !== selectedPage) {
    setState({ scope, selectedPage, page });
  }
  page = Math.min(page, pageCount);

  return {
    items: rivals.slice((page - 1) * pageSize, page * pageSize),
    paged: rivals.length > pageSize,
    nav: {
      page,
      pageSize,
      total: rivals.length,
      hasPrev: page > 1,
      hasNext: page < pageCount,
      onPage: (next: number) => setState((current) => ({ ...current, page: next })),
    },
  };
}
