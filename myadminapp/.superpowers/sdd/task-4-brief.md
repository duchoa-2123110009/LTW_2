### Task 4: Update WorkshopDetail.jsx — address & time

**Files:**
- Modify: `D:\Frontend_Java\src\pages\products\WorkshopDetail.jsx`

- [ ] **Step 1: Replace hardcoded location with workshop.address**

Lines 260-262:
```jsx
                      <p style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)', margin: 0 }}>Location</p>
                      <p style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, margin: 0 }}>{workshop.address || "To be announced"}</p>
```

- [ ] **Step 2: Add time display after schedule date**

In the hero section, after the `scheduleDate` span, add:
```jsx
                  <div className="d-flex align-items-center gap-2">
                    <span className="material-symbols-outlined">schedule</span>
                    <span style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600 }}>
                      {workshop.schedule ? new Date(workshop.schedule).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "TBD"}
                    </span>
                  </div>
```

- [ ] **Step 3: Start frontend to verify**

Run: `npm start` in `D:\Frontend_Java`
Expected: App starts without errors
