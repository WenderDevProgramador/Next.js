
import GitHub from "next-auth/providers/github";

const authConfig = {
    providers: [GitHub],
    session: {
        strategy: "jwt",
    },
};

export default authConfig;
