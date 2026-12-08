export function searchRooms(rooms, query) {
  return rooms.filter(room =>
    room.name.toLowerCase()
      .includes(query.toLowerCase())
  );
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter(room =>
    room.capacity >= minCapacity
  );
}