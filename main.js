import { rooms, bookings } from "./data/data.js";

import {
  searchRooms,
  filterByCapacity
} from "./utils/roomUtils.js";

import {
  createBooking
} from "./services/bookingService.js";


console.log("1. Аудиторияны іздеу");
console.log("Күтілетін нәтиже: 301");
console.log("Нақты нәтиже:", searchRooms(rooms, "301"));


console.log("\n2. Сыйымдылық бойынша сүзгілеу");
console.log("Күтілетін нәтиже: 301, 502");
console.log("Нақты нәтиже:", filterByCapacity(rooms, 30));


const candidate = {
  id: 2,
  roomId: 1,
  studentName: "Dana",
  date: "2026-12-10",
  startTime: "09:30",
  endTime: "10:30"
};

function test(title, expected, data) {
  const result = createBooking(rooms, bookings, data);

  console.log("\n" + title);
  console.log("Күтілетін нәтиже:", expected);
  console.log("Нақты нәтиже:", result);
}


test("3. Уақыт қабаттасады",
  "Бас тарту",
  candidate
);

test("4. Аудитория бос",
  "Сәтті",
  {
    ...candidate,
    startTime: "11:30",
    endTime: "12:00"
  }
);


test("5. Басқа аудитория",
  "Сәтті",
  {
    ...candidate,
    roomId: 2,
    startTime: "10:00",
    endTime: "11:30"
  }
);

test("6. Қате уақыт",
  "Бас тарту",
  {
    ...candidate,
    startTime: "11:00",
    endTime: "10:00"
  }
);


test("7. Аудитория табылмады",
  "Бас тарту",
  {
    ...candidate,
    roomId: 999
  }
);

test("8. ID қайталанады",
  "Бас тарту",
  {
    ...candidate,
    id: 1
  }
);