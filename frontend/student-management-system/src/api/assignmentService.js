/**
 * assignmentService.js
 *
 * Assignment API service — handles student and course assignment fetching.
 */

import apiClient from './axiosConfig';

/**
 * GET /api/v1/assignments/student/{studentId}
 * @param {number} studentId
 * @returns {Promise<Assignment[]>}
 */
export async function getStudentAssignments(studentId) {
    const res = await apiClient.get(`/assignments/student/${studentId}`);
    return res.data;
}

/**
 * GET /api/v1/assignments/course/{courseId}
 * @param {number} courseId
 * @returns {Promise<Assignment[]>}
 */
export async function getCourseAssignments(courseId) {
    const res = await apiClient.get(`/assignments/course/${courseId}`);
    return res.data;
}

/**
 * POST /api/v1/assignments
 * @param {object} data
 * @returns {Promise<Assignment>}
 */
export async function createAssignment(data) {
    const res = await apiClient.post('/assignments', data);
    return res.data;
}
