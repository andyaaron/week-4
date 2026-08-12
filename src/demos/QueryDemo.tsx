import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useRef } from "react";

// ─── Demo 3.4 — TanStack Query: structural sharing, live ─────────────────────
// The fake API returns a FRESH parse of the same JSON every call (new
// references, identical contents — exactly what a real refetch does).
// Query's structural sharing hands you back the PREVIOUS references when
// contents are unchanged: click Refetch and watch Object.is stay true.
// "Query didn't exempt you from reference identity — it industrialized it."

type Order = { id: number; name: string };

const fetchOrders = (): Promise<Order[]> =>
  new Promise((resolve) =>
    setTimeout(
      // JSON.parse simulates a network response: always brand-new objects
      () => resolve(JSON.parse('[{"id":1,"name":"lisinopril 10mg"},{"id":2,"name":"metformin 500mg"}]')),
      300
    )
  );

const queryClient = new QueryClient();

function OrdersInspector() {
  const { data, refetch, dataUpdatedAt, isFetching } = useQuery({
    queryKey: ["orders", 12, { status: "active" }], // object literal in a key is FINE:
    queryFn: fetchOrders,                            // keys are hashed structurally
  });

  const previous = useRef<Order[] | undefined>(undefined);
  const sameRef = previous.current !== undefined && Object.is(previous.current, data);
  if (data !== undefined) previous.current = data;

  return (
    <div className="demo-component">
      <p>
        orders: {data?.map((o) => o.name).join(", ") ?? "…"}{" "}
        <button onClick={() => refetch()} disabled={isFetching}>
          Refetch
        </button>
      </p>
      <p>
        last fetch: {dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : "—"} ·
        Object.is(previousData, data) → <strong>{String(sameRef)}</strong>
      </p>
      <p>
        <em>
          The network returned brand-new objects; Query compared structurally and
          kept the OLD references — so memoized children skip and effects don't
          re-fire. That's pattern 2.5 industrialized.
        </em>
      </p>
    </div>
  );
}

export default function QueryDemo() {
  return (
    <QueryClientProvider client={queryClient}>
      <OrdersInspector />
    </QueryClientProvider>
  );
}
