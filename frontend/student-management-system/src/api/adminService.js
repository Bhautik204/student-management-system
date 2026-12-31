/**
 * adminService.js
 *
 * Admin API service — uses shared axiosConfig interceptors.
 * Fixes: G1 (broken import + raw fetch) → now uses apiClient.
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/admin/stats
 * @returns {Promise<Object>} { totalStudents, totalCourses, totalFaculty, pendingActions }
 */
export async function getSystemStats() {
    const res = await apiClient.get('/admin/stats');
    return res.data;
}

/**
 * GET /api/v1/admin/enrollments/pending
 * @returns {Promise<Enrollment[]>}
 */
export async function getPendingEnrollments() {
    const res = await apiClient.get('/admin/enrollments/pending');
    return res.data;
}

/**
 * PATCH /api/v1/admin/enrollments/{id}/status?status=APPROVED
 * @param {number} id
 * @param {string} status - PENDING | APPROVED | REJECTED
 * @returns {Promise<Enrollment>}
 */
export async function updateEnrollmentStatus(id, status) {
    const res = await apiClient.patch(`/admin/enrollments/${id}/status?status=${status}`);
    return res.data;
}
