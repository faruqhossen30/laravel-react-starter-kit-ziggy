import { type SharedData } from '@/types';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function About({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <p>this is about</p>
            <Link href={route('dashboard')}>Dashboard</Link>
        </>
    );
}
