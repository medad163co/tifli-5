if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("Tifli PWA ready"))
      .catch(error => console.log(error));
  }
  