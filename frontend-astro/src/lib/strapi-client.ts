export interface ReservationPayload {
  name: string;
  phone: string;
  comment?: string;
}

export async function createReservation(
  strapiUrl: string,
  payload: ReservationPayload,
): Promise<void> {
  const res = await fetch(`${strapiUrl}/api/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: payload }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}
