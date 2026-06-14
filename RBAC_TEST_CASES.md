# RBAC Test Cases

## 1. Sidebar Visibility

1. Login as `admin`.
2. Verify sidebar shows: Dashboard, Students, Rooms, Complaints, Leaves.
3. Login as `warden`.
4. Verify sidebar shows: Dashboard, Students, Rooms, Complaints, Leaves.
5. Login as `student`.
6. Verify sidebar shows: Dashboard, My Room, My Complaints, My Leaves.
7. Verify student sidebar does not show Students, Rooms, Complaints, Leaves.

## 2. Route Protection

1. Login as `student` and try to open `/students`.
2. Verify redirect to `/dashboard`.
3. Login as `student` and open `/my-room`, `/my-complaints`, `/my-leaves`.
4. Verify access is granted.
5. Login as `warden` and open `/complaints`, `/leaves`, `/rooms`.
6. Verify access is granted.
7. Login as `warden` and open `/students`.
8. Verify access is granted.
9. Login as `admin` and open `/students`, `/rooms`, `/complaints`, `/leaves`.
10. Verify access is granted.

## 3. API Authorization

1. Use a `student` token to call `POST /api/complaints`.
2. Verify status is `201`.
3. Use a `student` token to call `GET /api/complaints`.
4. Verify status is `403` and message is `Access Denied`.
5. Use a `student` token to call `GET /api/complaints/my`.
6. Verify status is `200` and only own complaints are returned.
7. Use a `student` token to call `POST /api/leaves`.
8. Verify status is `201`.
9. Use a `student` token to call `GET /api/leaves`.
10. Verify status is `403` and message is `Access Denied`.
11. Use a `student` token to call `GET /api/leaves/my`.
12. Verify status is `200` and only own leaves are returned.
13. Use a `warden` token to call `GET /api/complaints` and `PUT /api/complaints/:id`.
14. Verify both return success.
15. Use a `warden` token to call `GET /api/leaves` and `PUT /api/leaves/:id`.
16. Verify both return success.
17. Use a `warden` token to call `POST /api/rooms`.
18. Verify status is `403` and message is `Access Denied`.
19. Use an `admin` token to call `POST`, `PUT`, `DELETE /api/rooms`.
20. Verify all return success.

## 4. Unauthorized / No Token Cases

1. Call any protected route without token.
2. Verify status is `401`.
3. Call admin-only route with non-admin token.
4. Verify status is `403` and message is `Access Denied`.

## 5. Student Dashboard Visibility

1. Login as `student`.
2. Verify dashboard shows only personal information: `Assigned Room`, `Latest Complaint Status`, `Latest Leave Status`, and `Recent Notifications`.
3. Verify student dashboard does NOT show management metrics such as `Total Students`, `Total Rooms`, `Pending Complaints`, or `Pending Leaves`.
