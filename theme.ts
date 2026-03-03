import { createTheme } from "@mantine/core";

export const theme = createTheme({
    fontFamily: 'DM Sans, sans-serif',
    headings: { fontFamily: 'DM Sans, sans-serif' },
    colors: {
        lightBlue: [
            '#f9fbff', // 0 - lightest
            '#f5f8ff', // 1
            '#eff4ff', // 2
            '#e7efff', // 3
            '#e0ebff', // 4
            '#f2f7ff', // 5 - base
            '#cce0ff', // 6
            '#a8c2ff', // 7
            '#86a4ff', // 8
            '#6586ff', // 9 - darkest
        ],
        blue: [
            '#e6f0fa', // 0 - lightest
            '#c2d9f3', // 1
            '#9dc2ec', // 2
            '#79abE5', // 3
            '#5594de', // 4
            '#1d6ab1', // 5 - base
            '#155287', // 6
            '#0e3b5d', // 7
            '#062533', // 8
            '#00100a', // 9 - darkest
        ],
    },
});