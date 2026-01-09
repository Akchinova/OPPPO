// eslint.config.js
/** @type {import('eslint').Linter.FlatConfig} */
module.exports = [
    {
        files: ['*.js'],
        languageOptions: {
            ecmaVersion: 12,
            sourceType: 'module',
        },
        rules: {
            'no-console': 'off', // Отключаем правило no-console
            'no-unused-vars': 'warn', // Пример: предупреждения для неиспользуемых переменных
        },
    },
];

