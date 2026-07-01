# Task 5 Report: Update Workshop cards with date & seats

## Summary
Added date/time/address/seats info to both WorkshopCard components.

## Files Modified
- `D:\Frontend_Java\src\pages\home\WorkshopCard.jsx` — Added schedule, address, and seat availability after the price line.
- `D:\Frontend_Java\src\components\WorkshopCard.jsx` — Added schedule, address, and seat availability after the discount line.

## Changes Made

### `src/pages/home/WorkshopCard.jsx`
- Schedule (date + time) formatted in `vi-VN` locale
- Address with `material-symbols-outlined` location icon
- Seat count as `quantity/maxParticipants chỗ trống`
- All inserted after price `<p>`, before closing `card-body`

### `src/components/WorkshopCard.jsx`
- Schedule (date + time) formatted in `vi-VN` locale
- Address text
- Seat count as `quantity/maxParticipants chỗ trống`
- All inserted after discount line, before the "Thêm vào giỏ" button

## Verification
`npm start` in `D:\Frontend_Java` — No compilation errors (app was already running on port 3000).
