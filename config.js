// Separate static hosting: replace empty string with your deployed wss:// relay address.
const RELAY_191 = '';
window.hardwoodNet = { relay: RELAY_191 || ((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'), typeAhead:false, warmJoin:false, maxPerTeam:3 };
