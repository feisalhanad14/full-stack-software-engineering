# Umoja Community: Design Document

## 1. User Stories

1. As a visitor, I want to browse a list of communities so that I can find one that interests me.
2. As a visitor, I want to search communities by name so that I can find a specific one quickly.
3. As a member, I want to join a community so that I can take part in its activities.
4. As a member, I want to post updates in a community so that other members can see them.
5. As a member, I want to comment on posts so that I can join the discussion.
6. As an admin, I want to create a community so that people have a place to gather.
7. As an admin, I want to remove inappropriate posts so that the community stays safe.
8. As a member, I want to leave a community so that I can stop receiving its updates.

## 2. Roles

| Role | Level | What they can do |
|------|-------|------------------|
| Member | Basic | Browse and search communities, join and leave, create posts and comments, edit or delete their own content |
| Admin | Elevated | Everything a member can do, plus create, edit and delete communities, remove any post or comment, and manage memberships |

## 3. Entities

### User
| Field | Type | Notes |
|-------|------|-------|
| id | string | Unique identifier |
| name | string | Display name |
| email | string | Unique, used to log in |
| role | 'member' or 'admin' | Defaults to member |
| createdAt | Date | Set on creation |

### Community
| Field | Type | Notes |
|-------|------|-------|
| id | string | Unique identifier |
| name | string | Community name |
| description | string | What the community is about |
| type | string | For example public or private |
| createdAt | Date | Set on creation |

### Membership
| Field | Type | Notes |
|-------|------|-------|
| id | string | Unique identifier |
| userId | string | References User |
| communityId | string | References Community |
| joinedAt | Date | Set when the user joins |

### Post
| Field | Type | Notes |
|-------|------|-------|
| id | string | Unique identifier |
| communityId | string | References Community |
| authorId | string | References User |
| title | string | Post title |
| content | string | Post body |
| createdAt | Date | Set on creation |

### Comment
| Field | Type | Notes |
|-------|------|-------|
| id | string | Unique identifier |
| postId | string | References Post |
| authorId | string | References User |
| content | string | Comment text |
| createdAt | Date | Set on creation |

## 4. API

All routes use the global prefix `/api`.

| Method | Endpoint | Description | Success | Errors |
|--------|----------|-------------|---------|--------|
| GET | /api/communities | List communities, optional `?search=` filters by name | 200 | none |
| GET | /api/communities/:id | Get one community | 200 | 404 if not found |
| POST | /api/communities | Create a community | 201 | 400 if invalid |
| PATCH | /api/communities/:id | Update a community (admin) | 200 | 404 |
| DELETE | /api/communities/:id | Delete a community (admin) | 200 | 404 |
| POST | /api/communities/:id/join | Join a community | 201 | 404, 409 if already a member |
| GET | /api/communities/:id/posts | List posts in a community | 200 | 404 |
| POST | /api/communities/:id/posts | Create a post | 201 | 400, 404 |
| POST | /api/posts/:id/comments | Comment on a post | 201 | 400, 404 |