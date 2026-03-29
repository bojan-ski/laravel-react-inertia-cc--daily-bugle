import { Head } from '@inertiajs/react';

interface HomeProps {
    appName: string;
    laravelVersion: string;
    phpVersion: string;
}

export default function Home({ appName, laravelVersion, phpVersion }: HomeProps) {
    return (
        <>
            <Head title="Home" />
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="max-w-lg text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Welcome to {appName}
                    </h1>
                    <p className="text-gray-500">
                        Laravel {laravelVersion} · PHP {phpVersion} · React 19 · Inertia 3
                    </p>
                    <p className="text-sm text-gray-400">
                        Built from scratch — no starter kits. You own every line.
                    </p>
                </div>
            </div>
        </>
    );
}