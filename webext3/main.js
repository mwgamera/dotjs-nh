"use strict"

let queue = []
let port = chrome.runtime.connectNative("klg.dotjs_nh")
port.onMessage.addListener(msg => queue.shift()(msg))

chrome.webNavigation.onCommitted.addListener(details => {
  port.postMessage(details.url)
  queue.push(msg => {
    if (msg[1]) msg[1].forEach(css =>
      chrome.scripting.insertCSS({
        css, origin: "USER",
        target: {
          tabId: details.tabId,
          frameIds: [details.frameId]
        }
      }))
    if (msg[0]) msg[0].forEach(code =>
      chrome.userScripts.execute({
        js: [{ code }],
        target: {
          tabId: details.tabId,
          frameIds: [details.frameId]
        }
      }))
  })
})
