import "@mantine/core/styles.css";
import '@mantine/charts/styles.css';
import '@mantine/spotlight/styles.css';
import "../styles/globals.css";
import Head from "next/head";
import { MantineProvider } from "@mantine/core";
import { theme } from "../theme";

export default function App({ Component, pageProps }: any) {
    return (
        <MantineProvider theme={theme}>
            <Head>
                <title>Winter is Coming · m-Path</title>
                <meta
                    name="viewport"
                    content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
                />
                <link rel="shortcut icon" href="/favicon.png" />
                <link
                    href="https://fonts.googleapis.com/css2?family=DM+Sans&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <Component {...pageProps} />
        </MantineProvider>
    );
}
