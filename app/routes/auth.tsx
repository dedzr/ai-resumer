import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const meta = () => {
    return [
        { title: "Resumer | Auth" },
        { name: "description", content: "Log in to Resumer" },
    ];
};

const Auth = () => {
    const { isLoading, auth, puterReady } = usePuterStore();
    const location = useLocation();
    const navigator = useNavigate();

    const params = new URLSearchParams(location.search);
    let nextPath = params.get("next");

    // Prevent open redirect attacks
    if (!nextPath || !nextPath.startsWith("/")) {
        nextPath = "/";
    }

    useEffect(() => {
        if (auth.isAuthenticated) {
            navigator(nextPath, { replace: true });
        }
    }, [auth.isAuthenticated, nextPath]);

    return (
        <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex flex-col items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10 ">
                    <div>
                        <h1>Welcome</h1>
                        <h2>Log in to continue your Job Journey</h2>
                    </div>
                    <div>
                        {isLoading || !puterReady ? (
                            <button className="auth-button animate-pulse ">
                                Loading...
                            </button>
                        ) : auth.isAuthenticated ? (
                            <button
                                onClick={auth.signOut}
                                className="auth-button"
                            >
                                Log Out
                            </button>
                        ) : (
                            <button
                                onClick={auth.signIn}
                                className="auth-button"
                            >
                                Log In
                            </button>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Auth;
