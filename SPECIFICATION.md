# Specification: Internal Kudos System

## 1. Executive Summary

This document outlines the requirements and technical design for a "Kudos" feature to be integrated into the internal employee portal. The system allows employees to recognize each other's efforts through public messages of appreciation.

## 2. Functional Requirements

- User Selection: Users must be able to select a colleague from a pre-populated list of employees.

- Kudos Message: Users can write a short text message (max 280 characters) of appreciation.

- Public Feed: A real-time dashboard showing the most recent kudos given across the company.

- Moderation (Admin):
  - Administrators can view all kudos.
  - Administrators have the authority to "Hide" or "Delete" messages that violate company policy.

## 3. User Stories

- As an employee, I want to send a kudos message to a teammate so their hard work is recognized.

- As a viewer, I want to see a live feed of kudos so I can stay motivated and see what others are achieving.

- As an administrator, I want to remove inappropriate messages to ensure the platform remains professional and positive.

## 4. Technical Design

### 4.1 Data Model (Database Schema)

Table: Kudos

| Field | Type | Description |
| :--- | :--- | :--- |
| id | UUID | Primary Key |
| sender_id | String | ID of the employee giving kudos |
| receiver_id | String | ID of the employee receiving kudos |
| message | Text | The appreciation message |
| timestamp | DateTime | When the kudos was sent |
| is_visible | Boolean | Default: true. Used for moderation to hide messages. |

### 4.2 API Endpoints

- GET /api/kudos: Fetch all visible kudos for the dashboard.

- POST /api/kudos: Submit a new kudos message.

- PATCH /api/kudos/:id: Update is_visible status (Admin only).

- DELETE /api/kudos/:id: Permanently remove a message (Admin only).

## 5. Implementation Plan

- Initialize a React frontend with a clean UI.

- Setup a mock Node.js backend to handle data persistence.

- Implement the "Kudos Form" and "Public Feed" components.

- Add "Admin Mode" toggle to demonstrate moderation capabilities.
