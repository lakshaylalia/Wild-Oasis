
import { add } from 'date-fns';

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(array) {
  return array[randomInt(0, array.length - 1)];
}

function fromToday(numDays, withTime = false) {
  const date = add(new Date(), { days: numDays });

  if (!withTime) {
    date.setUTCHours(0, 0, 0, 0);
  }

  return date.toISOString().slice(0, -1);
}

// ==========================================
// BOOKING OBSERVATIONS
// ==========================================

const observations = [
  '',
  '',
  '',
  'Please arrange an early check-in if possible.',
  'We would prefer a room with a mountain view.',
  'We are celebrating our anniversary.',
  'Please arrange a gluten-free breakfast.',
  'We will be arriving late at night.',
  'We need an extra bed for one guest.',
  'Please arrange a taxi from the airport.',
  'We are travelling with a small child.',
  'We would appreciate a quiet cabin.',
  'Please arrange some special decorations.',
  'We have a food allergy. Please contact us.',
  'We would prefer a late checkout.',
  'We are bringing a small pet.',
  'Please arrange additional towels.',
  'We are celebrating a birthday.',
  'We need a baby cot.',
  'We would like adjoining cabins if possible.',
  'Please prepare a vegetarian breakfast.',
  'We will arrive earlier than expected.',
  'We require wheelchair accessibility.',
  'We are travelling with elderly family members.',
  'Please arrange a romantic dinner.',
];

// ==========================================
// GENERATE 500 BOOKINGS
// ==========================================

export const bookings = Array.from({ length: 500 }, () => {

  // Booking check-in: previous 90 days to next 30 days
  const startOffset = randomInt(-90, 30);

  // Stay duration: 1-14 nights
  const stayDuration = randomInt(1, 14);

  const endOffset = startOffset + stayDuration;

  // Booking creation date must not be in the future
  const createdOffset = Math.min(
    0,
    startOffset - randomInt(1, 45)
  );

  return {
    created_at: fromToday(createdOffset, true),

    startDate: fromToday(startOffset),

    endDate: fromToday(endOffset),

    cabinId: randomInt(1, 8),

    // Matches guest IDs 1-200 in data-guests.js
    guestId: randomInt(1, 200),

    hasBreakfast: Math.random() > 0.4,

    observations: pick(observations),

    isPaid: Math.random() > 0.35,

    numGuests: randomInt(1, 10),
  };
});
