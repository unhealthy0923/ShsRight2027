const scriptUrl = new URL(document.currentScript.src);
const resourceUrl = new URL("strings.xml", scriptUrl);
const siteFolder = window.location.pathname.split("/").includes("2027") ? "2027" : "1979";
const main = document.querySelector(".main");

if (main && !main.hasAttribute("data-no-back-button")) {
    const backButton = document.createElement("button");
    const homeUrl = new URL(`../${siteFolder}/inbox/main.html`, scriptUrl);

    backButton.type = "button";
    backButton.className = "back-button";
    backButton.dataset.string = "back_button";
    backButton.textContent = "BACK";
    backButton.setAttribute("aria-label", "Back");
    backButton.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else if (window.location.href !== homeUrl.href) {
            window.location.assign(homeUrl.href);
        }
    });

    main.prepend(backButton);
}

const pageContainer = main || document.querySelector(".portal-shell");

if (pageContainer) {
    const connectionInfo = document.createElement("div");
    const connectionHeading = document.createElement("span");
    const connectionUser = document.createElement("span");

    connectionInfo.className = "connection-info";
    connectionInfo.setAttribute("role", "group");
    connectionInfo.setAttribute("aria-labelledby", "connection-info-heading");

    connectionHeading.id = "connection-info-heading";
    connectionHeading.className = "connection-info-heading";
    connectionHeading.dataset.string = "connection_info_title";
    connectionHeading.textContent = "접속 정보";

    const isPortalPage = document.body.classList.contains("portal-page");
    const is2027Page = siteFolder === "2027" && !isPortalPage;
    connectionUser.dataset.string = isPortalPage
        ? "login_connection_user"
        : is2027Page
            ? "connection_user_2027"
            : "connection_user";
    connectionUser.textContent = isPortalPage
        ? "접속자 : GUEST"
        : is2027Page
            ? "접속자 : 2027셩뷘♡"
            : "접속자 : 해숭이";

    connectionInfo.append(connectionHeading, connectionUser);
    pageContainer.append(connectionInfo);
}

fetch(resourceUrl)
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Unable to load strings.xml: ${response.status}`);
        }
        return response.text();
    })
    .then((xmlText) => {
        const xml = new DOMParser().parseFromString(xmlText, "application/xml");
        if (xml.querySelector("parsererror")) {
            throw new Error("Unable to parse strings.xml");
        }

        const strings = new Map(
            Array.from(xml.querySelectorAll("string"), (entry) => [
                entry.getAttribute("name"),
                entry.textContent,
            ]),
        );

        document.querySelectorAll("[data-string]").forEach((element) => {
            const value = strings.get(element.dataset.string);
            if (value !== undefined) {
                element.textContent = value;
            }
        });
    })
    .catch((error) => console.warn(error));