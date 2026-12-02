# Conventional Commits

This project follows [Conventional Commits](https://www.conventionalcommits.org/) to standardize commit messages.

Write every commit message, PR title and PR description in English.

## Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

## Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation
- **style**: Formatting, semicolons, etc.; no code change
- **refactor**: Code refactoring
- **perf**: Performance improvement
- **test**: Adding or fixing tests
- **chore**: Maintenance tasks that do not affect production code

## Examples

```
feat: add user authentication system
fix: resolve navigation issue on mobile devices
docs: update README with installation instructions
style: format code according to prettier rules
refactor: simplify component structure
perf: optimize image loading
test: add unit tests for user service
chore: update dependencies
```

## Scope (Optional)

```
feat(auth): add login functionality
fix(ui): resolve button alignment issue
docs(api): update endpoint documentation
```

## Body (Optional)

```
feat: add user authentication system

- Implement JWT token authentication
- Add login/logout functionality
- Create protected routes
- Add user profile management

Closes #123
```

## Footer (Optional)

```
feat: add user authentication system

Closes #123
BREAKING CHANGE: API endpoints now require authentication
``` 