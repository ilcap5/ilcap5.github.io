// Collegamento in tempo reale tra regia e telefoni tramite broker MQTT pubblico (WebSocket).
window.BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
window.Net = function (idx, room, sub, onMsg, onState) {
  const base = "indovina-canzone-gs/" + room + "/";
  const c = mqtt.connect(BROKERS[idx], { clientId: "idc_" + Math.random().toString(36).slice(2, 10), clean: true, reconnectPeriod: 2000, connectTimeout: 6000 });
  c.on("connect", () => { c.subscribe(base + sub); onState && onState("on"); });
  c.on("reconnect", () => onState && onState("retry"));
  c.on("offline", () => onState && onState("off"));
  c.on("error", () => onState && onState("err"));
  c.on("message", (t, m) => { try { onMsg(JSON.parse(m.toString())); } catch (e) {} });
  return {
    send(topic, obj, retain) { c.publish(base + topic, JSON.stringify(obj), { qos: 0, retain: !!retain }); },
    get on() { return c.connected; },
    end() { try { c.end(true); } catch (e) {} }
  };
};
