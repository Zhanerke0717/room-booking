export function isRoomAvailable(bookings, candidate) {
  return !bookings.some(booking =>
    booking.roomId === candidate.roomId &&
    booking.date === candidate.date &&
    candidate.startTime < booking.endTime &&
    candidate.endTime > booking.startTime
  );
}

export function createBooking(rooms, bookings, candidate) {


  if (!rooms.some(room => room.id === candidate.roomId)) {
    return {
      success: false,
      bookings,
      error: "Аудитория табылмады"
    };
  }

  
  if (candidate.startTime >= candidate.endTime) {
    return {
      success: false,
      bookings,
      error: "Уақыт аралығы дұрыс емес"
    };
  }


  if (bookings.some(booking => booking.id === candidate.id)) {
    return {
      success: false,
      bookings,
      error: "ID қайталанады"
    };
  }

  
  if (!isRoomAvailable(bookings, candidate)) {
    return {
      success: false,
      bookings,
      error: "Уақыт аралықтары қабаттасады"
    };
  }

  
  return {
    success: true,
    bookings: [...bookings, candidate],
    error: null
  };
}