/**
 * enrollmentService.js
 *
 * Enrollment API service — uses shared axiosConfig interceptors.
 * Migrated from services/api.js to consolidate API layer.
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/enrollments
 * @returns {Promise<Enrollment[]>}
 */
export async function getAllEnrollments() {
    const res = await apiClient.get('/enrollments');
    return res.data;
}

/**
 * GET /api/v1/enrollments/student/{studentId}
 * @param {number} studentId
 * @returns {Promise<Enrollment[]>}
 */
export async function getStudentEnrollments(studentId) {
    const res = await apiClient.get(`/enrollments/student/${studentId}`);
    return res.data;
}

/**
 * POST /api/v1/enrollments/{studentId}/{courseId}
 * @param {number} studentId
 * @param {number} courseId
 * @returns {Promise<Enrollment>}
 */
export async function enrollStudent(studentId, courseId) {
    const res = await apiClient.post(`/enrollments/${studentId}/${courseId}`);
    return res.data;
}

/**
 * PATCH /api/v1/enrollments/{id}/grade?grade=A
 * @param {number} id
 * @param {string} grade
 * @returns {Promise<Enrollment>}
 */
export async function updateGrade(id, grade) {
    const res = await apiClient.patch(`/enrollments/${id}/grade?grade=${grade}`);
    return res.data;
}

/**
 * PATCH /api/v1/enrollments/{id}/status?status=APPROVED
 * @param {number} id
 * @param {string} status
 * @returns {Promise<Enrollment>}
 */
export async function updateEnrollmentStatus(id, status) {
    const res = await apiClient.patch(`/enrollments/${id}/status?status=${status}`);
    return res.data;
}

/**
 * DELETE /api/v1/enrollments/{id}
 * @param {number} id
 * @returns {Promise<void>}
 */
export async function cancelEnrollment(id) {
    await apiClient.delete(`/enrollments/${id}`);
}
