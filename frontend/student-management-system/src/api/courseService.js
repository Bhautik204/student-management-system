/**
 * courseService.js
 *
 * Course CRUD API service — updated for Many-to-Many logic per CONTRACT.md.
 * Removed dead enrollStudentInCourse() (backend route doesn't exist).
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/courses
 * Optional filters: { department, status }
 * @returns {Promise<Course[]>}
 */
export async function getAllCourses(filters = {}) {
    const params = {};
    if (filters.department && filters.department !== 'All') params.department = filters.department;
    if (filters.status && filters.status !== 'All') params.status = filters.status;
    const res = await apiClient.get('/courses', { params });
    return res.data;
}

/**
 * GET /api/v1/courses/{id}
 * @param {number} id
 * @returns {Promise<Course>}
 */
export async function getCourseById(id) {
    const res = await apiClient.get(`/courses/${id}`);
    return res.data;
}

/**
 * POST /api/v1/courses
 * @param {object} data
 * @returns {Promise<Course>}
 */
export async function createCourse(data) {
    const res = await apiClient.post('/courses', data);
    return res.data;
}

/**
 * PUT /api/v1/courses/{id}
 * @param {number} id
 * @param {object} data
 * @returns {Promise<Course>}
 */
export async function updateCourse(id, data) {
    const res = await apiClient.put(`/courses/${id}`, data);
    return res.data;
}

/**
 * GET /api/v1/courses/archived
 * @returns {Promise<Course[]>}
 */
export async function getArchivedCourses() {
    const res = await apiClient.get('/courses/archived');
    return res.data;
}

/**
 * DELETE /api/v1/courses/{id}
 * @param {number} id
 * @returns {Promise<void>}
 */
export async function deleteCourse(id) {
    await apiClient.delete(`/courses/${id}`);
}

/**
 * Toggle archive status
 * @param {number} id
 * @param {boolean} archived
 */
export async function toggleArchive(id, archived) {
    const res = await apiClient.put(`/courses/${id}`, { archived });
    return res.data;
}
