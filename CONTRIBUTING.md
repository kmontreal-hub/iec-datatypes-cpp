# Contributing to IEC Datatypes for C/C++ Extension

Thank you for your interest in contributing to this extension! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn
- Git

### Development Setup
1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Compile the extension: `npm run compile`
5. Package for testing: `npx vsce package --allow-missing-repository`

## 📝 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code style and formatting
- Add comments for complex logic
- Use meaningful variable and function names

### Testing
- Test your changes in both AS Code and VS Code
- Verify syntax highlighting works with different themes
- Test autocomplete and hover functionality
- Ensure the extension works after restarting the editor

### Commit Messages
Use conventional commit format:
```
type(scope): description

feat: add new IEC datatype support
fix: resolve grammar injection issue
docs: update README with new features
```

## 🎯 Areas for Contribution

### High Priority
- **Additional IEC Keywords**: Add missing IEC 61131-3 datatypes
- **B&R Keywords**: Add more B&R Automation Studio specific keywords
- **Grammar Improvements**: Enhance syntax highlighting accuracy
- **Performance**: Optimize extension loading and grammar injection

### Medium Priority
- **Documentation**: Improve README, add examples
- **Testing**: Add unit tests and integration tests
- **CI/CD**: Enhance GitHub Actions workflows
- **Localization**: Add support for multiple languages

### Low Priority
- **Themes**: Create custom themes for IEC keywords
- **Snippets**: Add code snippets for common patterns
- **Commands**: Add useful commands for IEC development

## 🐛 Bug Reports

When reporting bugs, please include:
1. **Environment**: AS Code/VS Code version, OS
2. **Steps**: Clear steps to reproduce the issue
3. **Expected vs Actual**: What you expected vs what happened
4. **Screenshots**: If applicable
5. **Logs**: Extension logs (Help > Toggle Developer Tools)

## 💡 Feature Requests

When requesting features, please include:
1. **Use Case**: Why this feature is needed
2. **Implementation**: How you think it should work
3. **Examples**: Code examples if applicable
4. **Priority**: High/Medium/Low priority

## 🔧 Pull Request Process

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Make** your changes
4. **Test** thoroughly in both AS Code and VS Code
5. **Commit** with clear messages
6. **Push** to your branch
7. **Create** a Pull Request with detailed description

### PR Checklist
- [ ] Code follows existing style
- [ ] Changes are tested in AS Code and VS Code
- [ ] Syntax highlighting works with different themes
- [ ] Autocomplete and hover functionality works
- [ ] Extension works after restart
- [ ] Documentation is updated if needed
- [ ] No breaking changes (unless major version)

## 📋 Code Review

All contributions require review. Reviewers will check:
- **Functionality**: Does it work as expected?
- **Compatibility**: Does it work with AS Code and VS Code?
- **Performance**: Does it impact editor performance?
- **Security**: Are there any security concerns?
- **Documentation**: Is the code well-documented?

## 🎉 Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Given credit in the extension description

## 📞 Getting Help

If you need help:
1. Check existing issues and discussions
2. Create a new issue with the "help wanted" label
3. Join the project discussions

Thank you for contributing to making IEC development better! 🚀 