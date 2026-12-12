const loginForm = document.querySelector("#login-form");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(loginForm);
    const loginError = document.querySelector("#login-error");

    if (formData.get("password") === "19791127") {
        window.location.assign("../1979/menu/index.html");
        return;
    } else if (formData.get("password") === "2027") {
        try {
            const response = await fetch("allowed-users.csv", { cache: "no-store" });
            if (!response.ok) {
                throw new Error(`Unable to load allowed users: ${response.status}`);
            }

            const [header, ...rows] = (await response.text()).split(/\r?\n/);
            if (header.trim() !== "userId") {
                throw new Error("The allowed users CSV must start with a userId header.");
            }

            const allowedUserIds = rows
                .map((row) => row.trim())
                .filter(Boolean)
                .map((row) => row.replace(/^"(.*)"$/, "$1").replace(/""/g, '"'));
            const submittedUserId = String(formData.get("userId") || "").trim();

            if (allowedUserIds.includes(submittedUserId)) {
                window.location.assign("../2027/menu/index.html");
                return;
            }
        } catch (error) {
            console.error("Unable to verify the allowed user list.", error);
            loginError.textContent = "가입하지 않은 ID입니다. 가입신청을 부탁드립니다.";
            loginError.hidden = false;
            document.querySelector("#login-id").focus();
            return;
        }
    }

    loginError.hidden = false;
    document.querySelector("#login-password").focus();
});