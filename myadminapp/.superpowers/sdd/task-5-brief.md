### Task 5: Update Workshop cards with date & seats

**Files:**
- Modify: `D:\Frontend_Java\src\pages\home\WorkshopCard.jsx`
- Modify: `D:\Frontend_Java\src\components\WorkshopCard.jsx`

- [ ] **Step 1: Add date/time/address/seats to pages/home/WorkshopCard.jsx**

After the price line, before closing `card-body`:
```jsx
          <p className="text-muted small mb-0">
            {workshop.schedule ? new Date(workshop.schedule).toLocaleDateString("vi-VN") : ""}
            {workshop.schedule ? " - " + new Date(workshop.schedule).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0"><span className="material-symbols-outlined" style={{ fontSize: 14 }}>location_on</span> {workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
```

- [ ] **Step 2: Add date/time/address/seats to components/WorkshopCard.jsx**

After the discount line, before `button`:
```jsx
          <p className="text-muted small mb-0">
            {workshop.schedule ? new Date(workshop.schedule).toLocaleDateString("vi-VN") + " - " + new Date(workshop.schedule).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0">{workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
```

- [ ] **Step 3: Verify frontend compiles**

Run: `npm start` in `D:\Frontend_Java`
Expected: No errors
