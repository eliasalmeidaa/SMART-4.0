var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/nodes7/nodeS7.js
var require_nodeS7 = __commonJS({
  "node_modules/nodes7/nodeS7.js"(exports2, module2) {
    var net = require("net");
    var util = require("util");
    var effectiveDebugLevel = 0;
    var silentMode = false;
    module2.exports = NodeS7;
    function NodeS7(opts) {
      opts = opts || {};
      silentMode = opts.silent || false;
      effectiveDebugLevel = opts.debug ? 99 : 0;
      var self = this;
      self.connectReq = Buffer.from([3, 0, 0, 22, 17, 224, 0, 0, 0, 2, 0, 192, 1, 10, 193, 2, 1, 0, 194, 2, 1, 2]);
      self.negotiatePDU = Buffer.from([3, 0, 0, 25, 2, 240, 128, 50, 1, 0, 0, 0, 0, 0, 8, 0, 0, 240, 0, 0, 8, 0, 8, 3, 192]);
      self.readReqHeader = Buffer.from([3, 0, 0, 31, 2, 240, 128, 50, 1, 0, 0, 8, 0, 0, 14, 0, 0, 4, 1]);
      self.readReq = Buffer.alloc(1500);
      self.writeReqHeader = Buffer.from([3, 0, 0, 31, 2, 240, 128, 50, 1, 0, 0, 8, 0, 0, 14, 0, 0, 5, 1]);
      self.writeReq = Buffer.alloc(1500);
      self.resetPending = false;
      self.resetTimeout = void 0;
      self.isoclient = void 0;
      self.isoConnectionState = 0;
      self.requestMaxPDU = 960;
      self.maxPDU = 960;
      self.requestMaxParallel = 8;
      self.maxParallel = 8;
      self.parallelJobsNow = 0;
      self.maxGap = 5;
      self.doNotOptimize = false;
      self.connectCallback = void 0;
      self.readDoneCallback = void 0;
      self.writeDoneCallback = void 0;
      self.connectTimeout = void 0;
      self.PDUTimeout = void 0;
      self.globalTimeout = 1500;
      self.rack = 0;
      self.slot = 2;
      self.localTSAP = null;
      self.remoteTSAP = null;
      self.readPacketArray = [];
      self.writePacketArray = [];
      self.polledReadBlockList = [];
      self.instantWriteBlockList = [];
      self.globalReadBlockList = [];
      self.globalWriteBlockList = [];
      self.masterSequenceNumber = 1;
      self.translationCB = doNothing;
      self.connectionParams = void 0;
      self.connectionID = "UNDEF";
      self.addRemoveArray = [];
      self.readPacketValid = false;
      self.writeInQueue = false;
      self.connectCBIssued = false;
      self.dropConnectionCallback = null;
      self.dropConnectionTimer = null;
      self.reconnectTimer = void 0;
      self.rereadTimer = void 0;
    }
    NodeS7.prototype.getNextSeqNum = function() {
      var self = this;
      self.masterSequenceNumber += 1;
      if (self.masterSequenceNumber > 32767) {
        self.masterSequenceNumber = 1;
      }
      outputLog("seqNum is " + self.masterSequenceNumber, 1, self.connectionID);
      return self.masterSequenceNumber;
    };
    NodeS7.prototype.setTranslationCB = function(cb) {
      var self = this;
      if (typeof cb === "function") {
        outputLog("Translation OK");
        self.translationCB = cb;
      }
    };
    NodeS7.prototype.initiateConnection = function(cParam, callback) {
      var self = this;
      if (cParam === void 0) {
        cParam = { port: 102, host: "192.168.8.106" };
      }
      outputLog("Initiate Called - Connecting to PLC with address and parameters:");
      outputLog(cParam);
      if (typeof cParam.rack !== "undefined") {
        self.rack = cParam.rack;
      }
      if (typeof cParam.slot !== "undefined") {
        self.slot = cParam.slot;
      }
      if (typeof cParam.localTSAP !== "undefined") {
        self.localTSAP = cParam.localTSAP;
      }
      if (typeof cParam.remoteTSAP !== "undefined") {
        self.remoteTSAP = cParam.remoteTSAP;
      }
      if (typeof cParam.connection_name === "undefined") {
        self.connectionID = cParam.host + " S" + self.slot;
      } else {
        self.connectionID = cParam.connection_name;
      }
      if (typeof cParam.doNotOptimize !== "undefined") {
        self.doNotOptimize = cParam.doNotOptimize;
      }
      if (typeof cParam.timeout !== "undefined") {
        self.globalTimeout = cParam.timeout;
      }
      self.connectionParams = cParam;
      self.connectCallback = callback;
      self.connectCBIssued = false;
      self.connectNow(self.connectionParams, false);
    };
    NodeS7.prototype.dropConnection = function(callback) {
      var self = this;
      clearTimeout(self.reconnectTimer);
      clearTimeout(self.rereadTimer);
      clearTimeout(self.connectTimeout);
      clearTimeout(self.PDUTimeout);
      self.reconnectTimer = void 0;
      self.rereadTimer = void 0;
      self.connectTimeout = void 0;
      self.PDUTimeout = void 0;
      if (typeof self.isoclient !== "undefined") {
        self.dropConnectionCallback = callback;
        self.isoclient.end();
        self.dropConnectionTimer = setTimeout(function() {
          if (self.dropConnectionCallback) {
            self.connectionCleanup();
            self.dropConnectionCallback();
            self.dropConnectionCallback = null;
          }
        }, 2500);
      } else {
        callback();
      }
    };
    NodeS7.prototype.connectNow = function(cParam) {
      var self = this;
      clearTimeout(self.reconnectTimer);
      self.reconnectTimer = void 0;
      if (self.isoConnectionState >= 1) {
        return;
      }
      self.connectionCleanup();
      self.isoclient = net.connect(cParam);
      self.isoclient.setTimeout(cParam.timeout || 5e3, () => {
        self.isoclient.destroy();
        self.connectError.apply(self, [{ code: "EUSERTIMEOUT" }]);
      });
      self.isoclient.once("connect", () => {
        self.isoclient.setTimeout(0);
        self.onTCPConnect.apply(self, arguments);
      });
      self.isoConnectionState = 1;
      self.isoclient.on("error", function() {
        self.connectError.apply(self, arguments);
      });
      outputLog("<initiating a new connection " + Date() + ">", 1, self.connectionID);
      outputLog("Attempting to connect to host...", 0, self.connectionID);
    };
    NodeS7.prototype.connectError = function(e) {
      var self = this;
      outputLog("We Caught a connect error " + e.code, 0, self.connectionID);
      if (!self.connectCBIssued && typeof self.connectCallback === "function") {
        self.connectCBIssued = true;
        self.connectCallback(e);
      }
      self.isoConnectionState = 0;
    };
    NodeS7.prototype.readWriteError = function(e) {
      var self = this;
      outputLog("We Caught a read/write error " + e.code + " - will DISCONNECT and attempt to reconnect.");
      self.isoConnectionState = 0;
      self.connectionReset();
    };
    NodeS7.prototype.packetTimeout = function(packetType, packetSeqNum) {
      var self = this;
      outputLog("PacketTimeout called with type " + packetType + " and seq " + packetSeqNum, 1, self.connectionID);
      if (packetType === "connect") {
        outputLog("TIMED OUT connecting to the PLC - Disconnecting", 0, self.connectionID);
        outputLog("Wait for 2 seconds then try again.", 0, self.connectionID);
        self.connectionReset();
        outputLog("Scheduling a reconnect from packetTimeout, connect type", 0, self.connectionID);
        clearTimeout(self.reconnectTimer);
        self.reconnectTimer = setTimeout(function() {
          outputLog("The scheduled reconnect from packetTimeout, connect type, is happening now", 0, self.connectionID);
          if (self.isoConnectionState === 0) {
            self.connectNow.apply(self, arguments);
          }
        }, 2e3, self.connectionParams);
        return void 0;
      }
      if (packetType === "PDU") {
        outputLog("TIMED OUT waiting for PDU reply packet from PLC - Disconnecting");
        outputLog("Wait for 2 seconds then try again.", 0, self.connectionID);
        self.connectionReset();
        outputLog("Scheduling a reconnect from packetTimeout, connect type", 0, self.connectionID);
        clearTimeout(self.reconnectTimer);
        self.reconnectTimer = setTimeout(function() {
          outputLog("The scheduled reconnect from packetTimeout, PDU type, is happening now", 0, self.connectionID);
          self.connectNow.apply(self, arguments);
        }, 2e3, self.connectionParams);
        return void 0;
      }
      if (packetType === "read") {
        outputLog("READ TIMEOUT on sequence number " + packetSeqNum, 0, self.connectionID);
        if (self.isoConnectionState === 4) {
          outputLog("ConnectionReset from read packet timeout.", 0, self.connectionID);
          self.connectionReset();
        }
        self.readResponse(void 0, self.findReadIndexOfSeqNum(packetSeqNum));
        return void 0;
      }
      if (packetType === "write") {
        outputLog("WRITE TIMEOUT on sequence number " + packetSeqNum, 0, self.connectionID);
        if (self.isoConnectionState === 4) {
          outputLog("ConnectionReset from write packet timeout.", 0, self.connectionID);
          self.connectionReset();
        }
        self.writeResponse(void 0, self.findWriteIndexOfSeqNum(packetSeqNum));
        return void 0;
      }
      outputLog("Unknown timeout error.  Nothing was done - this shouldn't happen.");
    };
    NodeS7.prototype.onTCPConnect = function() {
      var self = this, connBuf;
      outputLog("TCP Connection Established to " + self.isoclient.remoteAddress + " on port " + self.isoclient.remotePort, 0, self.connectionID);
      outputLog("Will attempt ISO-on-TCP connection", 0, self.connectionID);
      self.isoConnectionState = 2;
      self.connectTimeout = setTimeout(function() {
        self.packetTimeout.apply(self, arguments);
      }, self.globalTimeout, "connect");
      connBuf = self.connectReq.slice();
      if (self.localTSAP !== null && self.remoteTSAP !== null) {
        outputLog("Using localTSAP [0x" + self.localTSAP.toString(16) + "] and remoteTSAP [0x" + self.remoteTSAP.toString(16) + "]", 0, self.connectionID);
        connBuf.writeUInt16BE(self.localTSAP, 16);
        connBuf.writeUInt16BE(self.remoteTSAP, 20);
      } else {
        outputLog("Using rack [" + self.rack + "] and slot [" + self.slot + "]", 0, self.connectionID);
        connBuf[21] = self.rack * 32 + self.slot;
      }
      self.isoclient.write(connBuf);
      self.isoclient.on("data", function() {
        self.onISOConnectReply.apply(self, arguments);
      });
      self.isoclient.on("end", function() {
        self.onClientDisconnect.apply(self, arguments);
      });
      self.isoclient.on("close", function() {
        self.onClientClose.apply(self, arguments);
      });
    };
    NodeS7.prototype.onISOConnectReply = function(data) {
      var self = this;
      self.isoclient.removeAllListeners("data");
      clearTimeout(self.connectTimeout);
      if (self.isoConnectionState != 2) {
        outputLog("Ignoring ISO connect reply, expecting isoConnectionState of 2, is currently " + self.isoConnectionState, 0, self.connectionID);
        return;
      }
      self.isoConnectionState = 3;
      if (data.readInt16BE(2) !== data.length || data.length < 22 || data[5] !== 208 || data[4] !== data.length - 5) {
        outputLog("INVALID PACKET or CONNECTION REFUSED - DISCONNECTING");
        outputLog(data);
        outputLog("TPKT Length From Header is " + data.readInt16BE(2) + " and RCV buffer length is " + data.length + " and COTP length is " + data.readUInt8(4) + " and data[5] is " + data[5]);
        self.connectionReset();
        return null;
      }
      outputLog("ISO-on-TCP Connection Confirm Packet Received", 0, self.connectionID);
      self.negotiatePDU.writeInt16BE(self.requestMaxParallel, 19);
      self.negotiatePDU.writeInt16BE(self.requestMaxParallel, 21);
      self.negotiatePDU.writeInt16BE(self.requestMaxPDU, 23);
      self.PDUTimeout = setTimeout(function() {
        self.packetTimeout.apply(self, arguments);
      }, self.globalTimeout, "PDU");
      self.isoclient.write(self.negotiatePDU.slice(0, 25));
      self.isoclient.on("data", function() {
        self.onPDUReply.apply(self, arguments);
      });
      self.isoclient.removeAllListeners("error");
      self.isoclient.on("error", function() {
        self.readWriteError.apply(self, arguments);
      });
    };
    NodeS7.prototype.onPDUReply = function(theData) {
      var self = this;
      self.isoclient.removeAllListeners("data");
      self.isoclient.removeAllListeners("error");
      clearTimeout(self.PDUTimeout);
      var data = checkRFCData(theData);
      if (data === "fastACK") {
        outputLog("Fast Acknowledge received.", 0, self.connectionID);
        self.isoclient.removeAllListeners("error");
        self.isoclient.removeAllListeners("data");
        self.isoclient.on("data", function() {
          self.onPDUReply.apply(self, arguments);
        });
        self.isoclient.on("error", function() {
          self.readWriteError.apply(self, arguments);
        });
      } else if (data[4] + 1 + 12 + data.readInt16BE(13) === data.readInt16BE(2) - 4) {
        self.isoConnectionState = 4;
        self.parallelJobsNow = 0;
        var partnerMaxParallel1 = data.readInt16BE(21);
        var partnerMaxParallel2 = data.readInt16BE(23);
        var partnerPDU = data.readInt16BE(25);
        self.maxParallel = self.requestMaxParallel;
        if (partnerMaxParallel1 < self.requestMaxParallel) {
          self.maxParallel = partnerMaxParallel1;
        }
        if (partnerMaxParallel2 < self.requestMaxParallel) {
          self.maxParallel = partnerMaxParallel2;
        }
        if (partnerPDU < self.requestMaxPDU) {
          self.maxPDU = partnerPDU;
        } else {
          self.maxPDU = self.requestMaxPDU;
        }
        outputLog("Received PDU Response - Proceeding with PDU " + self.maxPDU + " and " + self.maxParallel + " max parallel connections.", 0, self.connectionID);
        self.isoclient.on("data", function() {
          self.onResponse.apply(self, arguments);
        });
        self.isoclient.on("error", function() {
          self.readWriteError.apply(self, arguments);
        });
        if (!self.connectCBIssued && typeof self.connectCallback === "function") {
          self.connectCBIssued = true;
          self.connectCallback();
        }
      } else {
        outputLog("INVALID Telegram ", 0, self.connectionID);
        outputLog("Byte 0 From Header is " + theData[0] + " it has to be 0x03, Byte 5 From Header is  " + theData[5] + " and it has to be 0x0F ", 0, self.connectionID);
        outputLog("INVALID PDU RESPONSE or CONNECTION REFUSED - DISCONNECTING", 0, self.connectionID);
        outputLog("TPKT Length From Header is " + theData.readInt16BE(2) + " and RCV buffer length is " + theData.length + " and COTP length is " + theData.readUInt8(4) + " and data[6] is " + theData[6], 0, self.connectionID);
        outputLog(theData);
        self.isoclient.end();
        clearTimeout(self.reconnectTimer);
        self.reconnectTimer = setTimeout(function() {
          self.connectNow.apply(self, arguments);
        }, 2e3, self.connectionParams);
        return null;
      }
    };
    NodeS7.prototype.writeItems = function(arg, value, cb) {
      var self = this, i;
      outputLog("Preparing to WRITE " + arg + " to value " + value, 0, self.connectionID);
      if (self.isWriting() || self.writeInQueue) {
        outputLog("You must wait until all previous writes have finished before scheduling another. ", 0, self.connectionID);
        return 1;
      }
      if (typeof cb === "function") {
        self.writeDoneCallback = cb;
      } else {
        self.writeDoneCallback = doNothing;
      }
      self.instantWriteBlockList = [];
      if (typeof arg === "string") {
        self.instantWriteBlockList.push(stringToS7Addr(self.translationCB(arg), arg, self.connectionParams));
        if (typeof self.instantWriteBlockList[self.instantWriteBlockList.length - 1] !== "undefined") {
          self.instantWriteBlockList[self.instantWriteBlockList.length - 1].writeValue = value;
        }
      } else if (Array.isArray(arg) && Array.isArray(value) && arg.length == value.length) {
        for (i = 0; i < arg.length; i++) {
          if (typeof arg[i] === "string") {
            self.instantWriteBlockList.push(stringToS7Addr(self.translationCB(arg[i]), arg[i], self.connectionParams));
            if (typeof self.instantWriteBlockList[self.instantWriteBlockList.length - 1] !== "undefined") {
              self.instantWriteBlockList[self.instantWriteBlockList.length - 1].writeValue = value[i];
            }
          }
        }
      }
      for (i = self.instantWriteBlockList.length - 1; i >= 0; i--) {
        if (self.instantWriteBlockList[i] === void 0) {
          self.instantWriteBlockList.splice(i, 1);
          outputLog("Dropping an undefined write item.");
        }
      }
      self.prepareWritePacket();
      if (!self.isReading()) {
        self.sendWritePacket();
      } else {
        if (self.writeInQueue) {
          outputLog("Write was already in queue - should be prevented above", 1, self.connectionID);
        }
        self.writeInQueue = true;
        outputLog("Adding write to queue");
      }
      return 0;
    };
    NodeS7.prototype.findItem = function(useraddr) {
      var self = this, i;
      var commstate = { value: self.isoConnectionState !== 4, quality: "OK" };
      if (useraddr === "_COMMERR") {
        return commstate;
      }
      for (i = 0; i < self.polledReadBlockList.length; i++) {
        if (self.polledReadBlockList[i].useraddr === useraddr) {
          return self.polledReadBlockList[i];
        }
      }
      return void 0;
    };
    NodeS7.prototype.addItems = function(arg) {
      var self = this;
      self.addRemoveArray.push({ arg, action: "add" });
    };
    NodeS7.prototype.addItemsNow = function(arg) {
      var self = this, i;
      outputLog("Adding " + arg, 0, self.connectionID);
      if (typeof arg === "string" && arg !== "_COMMERR") {
        self.polledReadBlockList.push(stringToS7Addr(self.translationCB(arg), arg, self.connectionParams));
      } else if (Array.isArray(arg)) {
        for (i = 0; i < arg.length; i++) {
          if (typeof arg[i] === "string" && arg[i] !== "_COMMERR") {
            self.polledReadBlockList.push(stringToS7Addr(self.translationCB(arg[i]), arg[i], self.connectionParams));
          }
        }
      }
      for (i = self.polledReadBlockList.length - 1; i >= 0; i--) {
        if (self.polledReadBlockList[i] === void 0) {
          self.polledReadBlockList.splice(i, 1);
          outputLog("Dropping an undefined request item.", 0, self.connectionID);
        }
      }
      self.readPacketValid = false;
    };
    NodeS7.prototype.removeItems = function(arg) {
      var self = this;
      self.addRemoveArray.push({ arg, action: "remove" });
    };
    NodeS7.prototype.removeItemsNow = function(arg) {
      var self = this, i;
      if (typeof arg === "undefined") {
        self.polledReadBlockList = [];
      } else if (typeof arg === "string") {
        for (i = 0; i < self.polledReadBlockList.length; i++) {
          outputLog("TCBA " + self.translationCB(arg));
          if (self.polledReadBlockList[i].addr === self.translationCB(arg)) {
            outputLog("Splicing");
            self.polledReadBlockList.splice(i, 1);
          }
        }
      } else if (Array.isArray(arg)) {
        for (i = 0; i < self.polledReadBlockList.length; i++) {
          for (var j = 0; j < arg.length; j++) {
            if (self.polledReadBlockList[i].addr === self.translationCB(arg[j])) {
              self.polledReadBlockList.splice(i, 1);
            }
          }
        }
      }
      self.readPacketValid = false;
    };
    NodeS7.prototype.readAllItems = function(arg) {
      var self = this;
      outputLog("Reading All Items (readAllItems was called)", 1, self.connectionID);
      if (typeof arg === "function") {
        self.readDoneCallback = arg;
      } else {
        self.readDoneCallback = doNothing;
      }
      if (self.isoConnectionState !== 4) {
        outputLog("Unable to read when not connected. Return bad values.", 0, self.connectionID);
      }
      if (self.isWaiting()) {
        outputLog("Waiting to read for all R/W operations to complete.  Will re-trigger readAllItems in 100ms.", 0, self.connectionID);
        clearTimeout(self.rereadTimer);
        self.rereadTimer = setTimeout(function() {
          self.rereadTimer = void 0;
          self.readAllItems.apply(self, arguments);
        }, 100, arg);
        return;
      }
      self.addRemoveArray.forEach(function(element) {
        outputLog("Adding or Removing " + util.format(element), 1, self.connectionID);
        if (element.action === "remove") {
          self.removeItemsNow(element.arg);
        }
        if (element.action === "add") {
          self.addItemsNow(element.arg);
        }
      });
      self.addRemoveArray = [];
      if (!self.readPacketValid) {
        self.prepareReadPacket();
      }
      outputLog("Calling SRP from RAI", 1, self.connectionID);
      self.sendReadPacket();
    };
    NodeS7.prototype.isWaiting = function() {
      var self = this;
      return self.isReading() || self.isWriting();
    };
    NodeS7.prototype.isReading = function() {
      var self = this, i;
      for (i = 0; i < self.readPacketArray.length; i++) {
        if (self.readPacketArray[i].sent === true) {
          return true;
        }
      }
      return false;
    };
    NodeS7.prototype.isWriting = function() {
      var self = this, i;
      for (i = 0; i < self.writePacketArray.length; i++) {
        if (self.writePacketArray[i].sent === true) {
          return true;
        }
      }
      return false;
    };
    NodeS7.prototype.clearReadPacketTimeouts = function() {
      var self = this, i;
      outputLog("Clearing read PacketTimeouts", 1, self.connectionID);
      for (i = 0; i < self.readPacketArray.length; i++) {
        clearTimeout(self.readPacketArray[i].timeout);
        self.readPacketArray[i].sent = false;
        self.readPacketArray[i].rcvd = false;
      }
    };
    NodeS7.prototype.clearWritePacketTimeouts = function() {
      var self = this, i;
      outputLog("Clearing write PacketTimeouts", 1, self.connectionID);
      for (i = 0; i < self.writePacketArray.length; i++) {
        clearTimeout(self.writePacketArray[i].timeout);
        self.writePacketArray[i].sent = false;
        self.writePacketArray[i].rcvd = false;
      }
    };
    NodeS7.prototype.prepareWritePacket = function() {
      var self = this, i;
      var itemList = self.instantWriteBlockList;
      var requestList = [];
      var requestNumber = 0;
      itemList.sort(itemListSorter);
      if (itemList.length === 0) {
        return void 0;
      }
      self.globalWriteBlockList = [];
      self.globalWriteBlockList[0] = itemList[0];
      self.globalWriteBlockList[0].itemReference = [];
      self.globalWriteBlockList[0].itemReference.push(itemList[0]);
      var thisBlock = 0;
      itemList[0].block = thisBlock;
      var maxByteRequest = 4 * Math.floor((self.maxPDU - 18 - 12) / 4);
      maxByteRequest = 8 * Math.floor((self.maxPDU - 18 - 12) / 8);
      for (i = 0; i < itemList.length; i++) {
        self.globalWriteBlockList[i] = itemList[i];
        self.globalWriteBlockList[i].isOptimized = false;
        self.globalWriteBlockList[i].itemReference = [];
        self.globalWriteBlockList[i].itemReference.push(itemList[i]);
        bufferizeS7Item(itemList[i]);
      }
      var thisRequest = 0;
      for (i = 0; i < self.globalWriteBlockList.length; i++) {
        var startByte = self.globalWriteBlockList[i].offset;
        var remainingLength = self.globalWriteBlockList[i].byteLength;
        var lengthOffset = 0;
        requestList[thisRequest] = self.globalWriteBlockList[i].clone();
        self.globalWriteBlockList[i].parts = Math.ceil(self.globalWriteBlockList[i].byteLength / maxByteRequest);
        self.globalWriteBlockList[i].requestReference = [];
        for (var j = 0; j < self.globalWriteBlockList[i].parts; j++) {
          requestList[thisRequest] = self.globalWriteBlockList[i].clone();
          self.globalWriteBlockList[i].requestReference.push(requestList[thisRequest]);
          requestList[thisRequest].offset = startByte;
          requestList[thisRequest].byteLength = Math.min(maxByteRequest, remainingLength);
          requestList[thisRequest].byteLengthWithFill = requestList[thisRequest].byteLength;
          if (requestList[thisRequest].byteLengthWithFill % 2) {
            requestList[thisRequest].byteLengthWithFill += 1;
          }
          requestList[thisRequest].writeBuffer = self.globalWriteBlockList[i].writeBuffer.slice(lengthOffset, lengthOffset + requestList[thisRequest].byteLengthWithFill);
          requestList[thisRequest].writeQualityBuffer = self.globalWriteBlockList[i].writeQualityBuffer.slice(lengthOffset, lengthOffset + requestList[thisRequest].byteLengthWithFill);
          lengthOffset += self.globalWriteBlockList[i].requestReference[j].byteLength;
          if (self.globalWriteBlockList[i].parts > 1) {
            requestList[thisRequest].datatype = "BYTE";
            requestList[thisRequest].dtypelen = 1;
            requestList[thisRequest].arrayLength = requestList[thisRequest].byteLength;
          }
          remainingLength -= maxByteRequest;
          thisRequest++;
          startByte += maxByteRequest;
        }
      }
      self.clearWritePacketTimeouts();
      self.writePacketArray = [];
      while (requestNumber < requestList.length) {
        var numItems = 0;
        self.writeReqHeader.copy(self.writeReq, 0);
        var packetWriteLength = 10 + 4;
        self.writePacketArray.push(new S7Packet());
        var thisPacketNumber = self.writePacketArray.length - 1;
        self.writePacketArray[thisPacketNumber].seqNum = self.getNextSeqNum();
        self.writePacketArray[thisPacketNumber].itemList = [];
        for (i = requestNumber; i < requestList.length; i++) {
          if (requestList[i].byteLengthWithFill + 12 + 4 + packetWriteLength > self.maxPDU) {
            if (numItems === 0) {
              outputLog("breaking when we shouldn't, byte length with fill is  " + requestList[i].byteLengthWithFill + " max byte request " + maxByteRequest, 0, self.connectionID);
              throw new Error("Somehow write request didn't split properly - exiting.  Report this as a bug.");
            }
            break;
          }
          requestNumber++;
          numItems++;
          packetWriteLength += requestList[i].byteLengthWithFill + 12 + 4;
          self.writePacketArray[thisPacketNumber].itemList.push(requestList[i]);
        }
      }
    };
    NodeS7.prototype.prepareReadPacket = function() {
      var self = this, i;
      var itemList = self.polledReadBlockList;
      var requestList = [];
      for (i = itemList.length - 1; i >= 0; i--) {
        if (itemList[i] === void 0) {
          itemList.splice(i, 1);
          outputLog("Dropping an undefined request item.", 0, self.connectionID);
        }
      }
      itemList.sort(itemListSorter);
      if (itemList.length === 0) {
        return void 0;
      }
      self.globalReadBlockList = [];
      self.globalReadBlockList[0] = itemList[0];
      self.globalReadBlockList[0].itemReference = [];
      self.globalReadBlockList[0].itemReference.push(itemList[0]);
      var thisBlock = 0;
      itemList[0].block = thisBlock;
      var maxByteRequest = 4 * Math.floor((self.maxPDU - 18) / 4);
      for (i = 1; i < itemList.length; i++) {
        if (itemList[i].areaS7Code !== self.globalReadBlockList[thisBlock].areaS7Code || // Can't optimize between areas
        itemList[i].dbNumber !== self.globalReadBlockList[thisBlock].dbNumber || // Can't optimize across DBs
        !self.isOptimizableArea(itemList[i].areaS7Code) || // Can't optimize T,C (I don't think) and definitely not P.
        itemList[i].offset - self.globalReadBlockList[thisBlock].offset + itemList[i].byteLength > maxByteRequest || // If this request puts us over our max byte length, create a new block for consistency reasons.
        itemList[i].offset - (self.globalReadBlockList[thisBlock].offset + self.globalReadBlockList[thisBlock].byteLength) > self.maxGap) {
          outputLog("Skipping optimization of item " + itemList[i].addr, 0, self.connectionID);
          thisBlock = thisBlock + 1;
          self.globalReadBlockList[thisBlock] = itemList[i];
          self.globalReadBlockList[thisBlock].isOptimized = false;
          self.globalReadBlockList[thisBlock].itemReference = [];
          self.globalReadBlockList[thisBlock].itemReference.push(itemList[i]);
        } else {
          outputLog("Attempting optimization of item " + itemList[i].addr + " with " + self.globalReadBlockList[thisBlock].addr, 0, self.connectionID);
          self.globalReadBlockList[thisBlock].byteLength = Math.max(self.globalReadBlockList[thisBlock].byteLength, itemList[i].offset - self.globalReadBlockList[thisBlock].offset + itemList[i].byteLength);
          itemList[i].byteBuffer = self.globalReadBlockList[thisBlock].byteBuffer.slice(itemList[i].offset - self.globalReadBlockList[thisBlock].offset, itemList[i].offset - self.globalReadBlockList[thisBlock].offset + itemList[i].byteLength);
          itemList[i].qualityBuffer = self.globalReadBlockList[thisBlock].qualityBuffer.slice(itemList[i].offset - self.globalReadBlockList[thisBlock].offset, itemList[i].offset - self.globalReadBlockList[thisBlock].offset + itemList[i].byteLength);
          self.globalReadBlockList[thisBlock].isOptimized = true;
          self.globalReadBlockList[thisBlock].itemReference.push(itemList[i]);
        }
      }
      var thisRequest = 0;
      for (i = 0; i < self.globalReadBlockList.length; i++) {
        requestList[thisRequest] = self.globalReadBlockList[i].clone();
        self.globalReadBlockList[i].parts = Math.ceil(self.globalReadBlockList[i].byteLength / maxByteRequest);
        outputLog("self.globalReadBlockList " + i + " parts is " + self.globalReadBlockList[i].parts + " offset is " + self.globalReadBlockList[i].offset + " MBR is " + maxByteRequest, 1, self.connectionID);
        var startByte = self.globalReadBlockList[i].offset;
        var remainingLength = self.globalReadBlockList[i].byteLength;
        self.globalReadBlockList[i].requestReference = [];
        for (var j = 0; j < self.globalReadBlockList[i].parts; j++) {
          requestList[thisRequest] = self.globalReadBlockList[i].clone();
          self.globalReadBlockList[i].requestReference.push(requestList[thisRequest]);
          requestList[thisRequest].offset = startByte;
          requestList[thisRequest].byteLength = Math.min(maxByteRequest, remainingLength);
          requestList[thisRequest].byteLengthWithFill = requestList[thisRequest].byteLength;
          if (requestList[thisRequest].byteLengthWithFill % 2) {
            requestList[thisRequest].byteLengthWithFill += 1;
          }
          if (self.globalReadBlockList[i].parts > 1) {
            requestList[thisRequest].datatype = "BYTE";
            requestList[thisRequest].dtypelen = 1;
            requestList[thisRequest].arrayLength = requestList[thisRequest].byteLength;
          }
          remainingLength -= maxByteRequest;
          thisRequest++;
          startByte += maxByteRequest;
        }
      }
      var requestNumber = 0;
      self.clearReadPacketTimeouts();
      self.readPacketArray = [];
      while (requestNumber < requestList.length) {
        var numItems = 0;
        self.readReqHeader.copy(self.readReq, 0);
        var packetReplyLength = 12 + 2;
        var packetRequestLength = 12;
        self.readPacketArray.push(new S7Packet());
        var thisPacketNumber = self.readPacketArray.length - 1;
        self.readPacketArray[thisPacketNumber].seqNum = 0;
        self.readPacketArray[thisPacketNumber].itemList = [];
        for (i = requestNumber; i < requestList.length; i++) {
          if (requestList[i].byteLengthWithFill + 4 + packetReplyLength > self.maxPDU || packetRequestLength + 12 > self.maxPDU) {
            outputLog("Splitting request: " + numItems + " items, requestLength would be " + (packetRequestLength + 12) + ", replyLength would be " + (requestList[i].byteLengthWithFill + 4 + packetReplyLength) + ", PDU is " + self.maxPDU, 1, self.connectionID);
            if (numItems === 0) {
              outputLog("breaking when we shouldn't, rlibl " + requestList[i].byteLengthWithFill + " MBR " + maxByteRequest, 0, self.connectionID);
              throw new Error("Somehow write request didn't split properly - exiting.  Report this as a bug.");
            }
            break;
          }
          requestNumber++;
          numItems++;
          packetReplyLength += requestList[i].byteLengthWithFill + 4;
          packetRequestLength += 12;
          self.readPacketArray[thisPacketNumber].itemList.push(requestList[i]);
        }
      }
      self.readPacketValid = true;
    };
    NodeS7.prototype.sendReadPacket = function() {
      var self = this, i, j, flagReconnect = false;
      outputLog("SendReadPacket called", 1, self.connectionID);
      if (!self.readPacketArray.length && typeof self.readDoneCallback === "function") {
        self.readDoneCallback(false, {});
      }
      for (i = 0; i < self.readPacketArray.length; i++) {
        if (self.readPacketArray[i].sent) {
          continue;
        }
        if (self.parallelJobsNow >= self.maxParallel) {
          continue;
        }
        self.readPacketArray[i].seqNum = self.getNextSeqNum();
        self.readPacketArray[i].reqTime = process.hrtime();
        self.readReq.writeUInt8(self.readPacketArray[i].itemList.length, 18);
        self.readReq.writeUInt16BE(19 + self.readPacketArray[i].itemList.length * 12, 2);
        self.readReq.writeUInt16BE(self.readPacketArray[i].seqNum, 11);
        self.readReq.writeUInt16BE(self.readPacketArray[i].itemList.length * 12 + 2, 13);
        for (j = 0; j < self.readPacketArray[i].itemList.length; j++) {
          S7AddrToBuffer(self.readPacketArray[i].itemList[j], false).copy(self.readReq, 19 + j * 12);
        }
        if (self.isoConnectionState == 4) {
          outputLog("Sending Read Packet With Sequence Number " + self.readPacketArray[i].seqNum, 1, self.connectionID);
          self.readPacketArray[i].timeout = setTimeout(function() {
            self.packetTimeout.apply(self, arguments);
          }, self.globalTimeout, "read", self.readPacketArray[i].seqNum);
          self.isoclient.write(self.readReq.slice(0, 19 + self.readPacketArray[i].itemList.length * 12));
          self.readPacketArray[i].sent = true;
          self.readPacketArray[i].rcvd = false;
          self.readPacketArray[i].timeoutError = false;
          self.parallelJobsNow += 1;
        } else {
          self.readPacketArray[i].sent = true;
          self.readPacketArray[i].rcvd = false;
          self.readPacketArray[i].timeoutError = true;
          if (!flagReconnect) {
            outputLog("Not Sending Read Packet because we are not connected - ISO CS is " + self.isoConnectionState, 0, self.connectionID);
          }
          if (self.isoConnectionState === 0) {
            flagReconnect = true;
          }
          outputLog("Requesting PacketTimeout Due to ISO CS NOT 4 - READ SN " + self.readPacketArray[i].seqNum, 1, self.connectionID);
          self.readPacketArray[i].timeout = setTimeout(function() {
            self.packetTimeout.apply(self, arguments);
          }, 0, "read", self.readPacketArray[i].seqNum);
        }
      }
    };
    NodeS7.prototype.sendWritePacket = function() {
      var self = this, i, dataBuffer, itemBuffer, dataBufferPointer, flagReconnect;
      dataBuffer = Buffer.alloc(8192);
      self.writeInQueue = false;
      for (i = 0; i < self.writePacketArray.length; i++) {
        if (self.writePacketArray[i].sent) {
          continue;
        }
        if (self.parallelJobsNow >= self.maxParallel) {
          continue;
        }
        self.writePacketArray[i].reqTime = process.hrtime();
        self.writeReq.writeUInt8(self.writePacketArray[i].itemList.length, 18);
        self.writeReq.writeUInt16BE(self.writePacketArray[i].seqNum, 11);
        dataBufferPointer = 0;
        for (var j = 0; j < self.writePacketArray[i].itemList.length; j++) {
          S7AddrToBuffer(self.writePacketArray[i].itemList[j], true).copy(self.writeReq, 19 + j * 12);
          itemBuffer = getWriteBuffer(self.writePacketArray[i].itemList[j]);
          itemBuffer.copy(dataBuffer, dataBufferPointer);
          dataBufferPointer += itemBuffer.length;
          if (j < self.writePacketArray[i].itemList.length - 1) {
            if (itemBuffer.length % 2) {
              dataBufferPointer += 1;
            }
          }
        }
        self.writeReq.writeUInt16BE(19 + self.writePacketArray[i].itemList.length * 12 + dataBufferPointer, 2);
        self.writeReq.writeUInt16BE(self.writePacketArray[i].itemList.length * 12 + 2, 13);
        self.writeReq.writeUInt16BE(dataBufferPointer, 15);
        dataBuffer.copy(self.writeReq, 19 + self.writePacketArray[i].itemList.length * 12, 0, dataBufferPointer);
        if (self.isoConnectionState === 4) {
          self.writePacketArray[i].timeout = setTimeout(function() {
            self.packetTimeout.apply(self, arguments);
          }, self.globalTimeout, "write", self.writePacketArray[i].seqNum);
          self.isoclient.write(self.writeReq.slice(0, 19 + dataBufferPointer + self.writePacketArray[i].itemList.length * 12));
          self.writePacketArray[i].sent = true;
          self.writePacketArray[i].rcvd = false;
          self.writePacketArray[i].timeoutError = false;
          self.parallelJobsNow += 1;
          outputLog("Sending Write Packet With Sequence Number " + self.writePacketArray[i].seqNum, 1, self.connectionID);
        } else {
          self.writePacketArray[i].sent = true;
          self.writePacketArray[i].rcvd = false;
          self.writePacketArray[i].timeoutError = true;
          self.writePacketArray[i].timeout = setTimeout(function() {
            self.packetTimeout.apply(self, arguments);
          }, 0, "write", self.writePacketArray[i].seqNum);
          if (self.isoConnectionState === 0) {
            flagReconnect = true;
          }
        }
      }
    };
    NodeS7.prototype.isOptimizableArea = function(area) {
      var self = this;
      if (self.doNotOptimize) {
        return false;
      }
      switch (area) {
        case 132:
        // db
        case 129:
        // input bytes
        case 130:
        // output bytes
        case 131:
          return true;
        default:
          return false;
      }
    };
    NodeS7.prototype.onResponse = function(theData) {
      var self = this;
      if (!(theData && theData.length > 6)) {
        outputLog("INVALID READ RESPONSE - DISCONNECTING");
        outputLog("The incoming packet doesn't have the required minimum length of 7 bytes");
        outputLog(theData);
        self.connectionReset();
        return;
      }
      var data = checkRFCData(theData);
      if (data === "fastACK") {
        outputLog("Fast Acknowledge received.", 0, self.connectionID);
        self.isoclient.removeAllListeners("error");
        self.isoclient.removeAllListeners("data");
        self.isoclient.on("data", function() {
          self.onResponse.apply(self, arguments);
        });
        self.isoclient.on("error", function() {
          self.readWriteError.apply(self, arguments);
        });
      } else if (data[7] === 50) {
        if (data.length > 8 && data[8] != 3) {
          outputLog("PDU type (byte 8) was returned as " + data[8] + " where the response PDU of 3 was expected.");
          outputLog("Maybe you are requesting more than 240 bytes of data in a packet?");
          outputLog(data);
          self.connectionReset();
          return null;
        }
        if (data.length > data.readInt16BE(2)) {
          outputLog("An oversize packet was detected.  Excess length is " + (data.length - data.readInt16BE(2)) + ".  ");
          outputLog("We assume this is because two packets were sent at nearly the same time by the PLC.");
          outputLog("We are slicing the buffer and scheduling the second half for further processing next loop.");
          setTimeout(function() {
            self.onResponse.apply(self, arguments);
          }, 0, data.slice(data.readInt16BE(2)));
        }
        if (data.length < data.readInt16BE(2) || data.readInt16BE(2) < 22 || data[5] !== 240 || data[4] + 1 + 12 + 4 + data.readInt16BE(13) + data.readInt16BE(15) !== data.readInt16BE(2) || !(data[6] >> 7) || data[7] !== 50 || data[8] !== 3) {
          outputLog("INVALID READ RESPONSE - DISCONNECTING");
          outputLog("TPKT Length From Header is " + data.readInt16BE(2) + " and RCV buffer length is " + data.length + " and COTP length is " + data.readUInt8(4) + " and data[6] is " + data[6]);
          outputLog(data);
          self.connectionReset();
          return null;
        }
        outputLog("Received " + data.readUInt16BE(15) + " bytes of S7-data from PLC.  Sequence number is " + data.readUInt16BE(11), 1, self.connectionID);
        var foundSeqNum;
        var isReadResponse, isWriteResponse;
        foundSeqNum = self.findReadIndexOfSeqNum(data.readUInt16BE(11));
        if (foundSeqNum === void 0) {
          foundSeqNum = self.findWriteIndexOfSeqNum(data.readUInt16BE(11));
          if (foundSeqNum !== void 0) {
            self.writeResponse(data, foundSeqNum);
            isWriteResponse = true;
          }
        } else {
          isReadResponse = true;
          self.readResponse(data, foundSeqNum);
        }
        if (!isReadResponse && !isWriteResponse) {
          outputLog("Sequence number that arrived wasn't a write reply either - dropping");
          outputLog(data);
          return null;
        }
      } else {
        outputLog("INVALID READ RESPONSE - DISCONNECTING");
        outputLog("TPKT Length From Header is " + theData.readInt16BE(2) + " and RCV buffer length is " + theData.length + " and COTP length is " + theData.readUInt8(4) + " and data[6] is " + theData[6]);
        outputLog(theData);
        self.connectionReset();
        return null;
      }
    };
    NodeS7.prototype.findReadIndexOfSeqNum = function(seqNum) {
      var self = this, packetCounter;
      for (packetCounter = 0; packetCounter < self.readPacketArray.length; packetCounter++) {
        if (self.readPacketArray[packetCounter].seqNum == seqNum) {
          return packetCounter;
        }
      }
      return void 0;
    };
    NodeS7.prototype.findWriteIndexOfSeqNum = function(seqNum) {
      var self = this, packetCounter;
      for (packetCounter = 0; packetCounter < self.writePacketArray.length; packetCounter++) {
        if (self.writePacketArray[packetCounter].seqNum == seqNum) {
          return packetCounter;
        }
      }
      return void 0;
    };
    NodeS7.prototype.writeResponse = function(data, foundSeqNum) {
      var self = this, dataPointer = 21, i, anyBadQualities;
      for (var itemCount = 0; itemCount < self.writePacketArray[foundSeqNum].itemList.length; itemCount++) {
        dataPointer = processS7WriteItem(data, self.writePacketArray[foundSeqNum].itemList[itemCount], dataPointer);
        if (!dataPointer) {
          outputLog("Stopping Processing Write Response Packet due to unrecoverable packet error");
          break;
        }
      }
      self.writePacketArray[foundSeqNum].reqTime = process.hrtime(self.writePacketArray[foundSeqNum].reqTime);
      outputLog("Time is " + self.writePacketArray[foundSeqNum].reqTime[0] + " seconds and " + Math.round(self.writePacketArray[foundSeqNum].reqTime[1] * 10 / 1e6) / 10 + " ms.", 1, self.connectionID);
      if (!self.writePacketArray[foundSeqNum].rcvd) {
        self.writePacketArray[foundSeqNum].rcvd = true;
        self.parallelJobsNow--;
      }
      clearTimeout(self.writePacketArray[foundSeqNum].timeout);
      if (!self.writePacketArray.every(doneSending)) {
        outputLog("Not done sending - sending more packets from writeResponse", 1, self.connectionID);
        self.sendWritePacket();
      } else {
        outputLog("Received all packets in writeResponse", 1, self.connectionID);
        for (i = 0; i < self.writePacketArray.length; i++) {
          self.writePacketArray[i].sent = false;
          self.writePacketArray[i].rcvd = false;
        }
        anyBadQualities = false;
        for (i = 0; i < self.globalWriteBlockList.length; i++) {
          writePostProcess(self.globalWriteBlockList[i]);
          for (var k = 0; k < self.globalWriteBlockList[i].itemReference.length; k++) {
            outputLog(self.globalWriteBlockList[i].itemReference[k].addr + " write completed with quality " + self.globalWriteBlockList[i].itemReference[k].writeQuality, 0, self.connectionID);
            if (!isQualityOK(self.globalWriteBlockList[i].itemReference[k].writeQuality)) {
              anyBadQualities = true;
            }
          }
          if (!isQualityOK(self.globalWriteBlockList[i].writeQuality)) {
            anyBadQualities = true;
          }
        }
        if (self.resetPending) {
          outputLog("Calling reset from writeResponse as there is one pending", 0, self.connectionID);
          self.resetNow();
        }
        if (self.isoConnectionState === 0) {
          self.connectNow(self.connectionParams, false);
        }
        outputLog("We are calling back our writeDoneCallback.", 1, self.connectionID);
        if (typeof self.writeDoneCallback === "function") {
          self.writeDoneCallback(anyBadQualities);
        }
      }
    };
    function doneSending(element) {
      return element.sent && element.rcvd ? true : false;
    }
    NodeS7.prototype.readResponse = function(data, foundSeqNum) {
      var self = this, i;
      var anyBadQualities;
      var dataPointer = 21;
      var dataObject = {};
      outputLog("ReadResponse called", 1, self.connectionID);
      if (!self.readPacketArray[foundSeqNum].sent) {
        outputLog("WARNING: Received a read response packet that was not marked as sent", 0, self.connectionID);
        return null;
      }
      if (self.readPacketArray[foundSeqNum].rcvd) {
        outputLog("WARNING: Received a read response packet that was already marked as received", 0, self.connectionID);
        return null;
      }
      for (var itemCount = 0; itemCount < self.readPacketArray[foundSeqNum].itemList.length; itemCount++) {
        dataPointer = processS7Packet(data, self.readPacketArray[foundSeqNum].itemList[itemCount], dataPointer, self.connectionID);
        if (!dataPointer) {
          outputLog("Received a ZERO RESPONSE Processing Read Packet due to unrecoverable packet error", 0, self.connectionID);
        }
      }
      self.readPacketArray[foundSeqNum].reqTime = process.hrtime(self.readPacketArray[foundSeqNum].reqTime);
      outputLog("Time is " + self.readPacketArray[foundSeqNum].reqTime[0] + " seconds and " + Math.round(self.readPacketArray[foundSeqNum].reqTime[1] * 10 / 1e6) / 10 + " ms.", 1, self.connectionID);
      if (!self.readPacketArray[foundSeqNum].rcvd) {
        self.readPacketArray[foundSeqNum].rcvd = true;
        self.parallelJobsNow--;
      }
      clearTimeout(self.readPacketArray[foundSeqNum].timeout);
      if (self.readPacketArray.every(doneSending)) {
        for (i = 0; i < self.readPacketArray.length; i++) {
          self.readPacketArray[i].sent = false;
          self.readPacketArray[i].rcvd = false;
        }
        anyBadQualities = false;
        for (i = 0; i < self.globalReadBlockList.length; i++) {
          var lengthOffset = 0;
          for (var j = 0; j < self.globalReadBlockList[i].requestReference.length; j++) {
            self.globalReadBlockList[i].requestReference[j].byteBuffer.copy(self.globalReadBlockList[i].byteBuffer, lengthOffset, 0, self.globalReadBlockList[i].requestReference[j].byteLength);
            self.globalReadBlockList[i].requestReference[j].qualityBuffer.copy(self.globalReadBlockList[i].qualityBuffer, lengthOffset, 0, self.globalReadBlockList[i].requestReference[j].byteLength);
            lengthOffset += self.globalReadBlockList[i].requestReference[j].byteLength;
          }
          for (var k = 0; k < self.globalReadBlockList[i].itemReference.length; k++) {
            processS7ReadItem(self.globalReadBlockList[i].itemReference[k]);
            outputLog("Address " + self.globalReadBlockList[i].itemReference[k].addr + " has value " + self.globalReadBlockList[i].itemReference[k].value + " and quality " + self.globalReadBlockList[i].itemReference[k].quality, 1, self.connectionID);
            if (!isQualityOK(self.globalReadBlockList[i].itemReference[k].quality)) {
              anyBadQualities = true;
              dataObject[self.globalReadBlockList[i].itemReference[k].useraddr] = self.globalReadBlockList[i].itemReference[k].quality;
            } else {
              dataObject[self.globalReadBlockList[i].itemReference[k].useraddr] = self.globalReadBlockList[i].itemReference[k].value;
            }
          }
        }
        if (!self.writeInQueue) {
          if (self.resetPending) {
            outputLog("Calling reset from readResponse as there is one pending", 0, self.connectionID);
            self.resetNow();
          }
          if (self.isoConnectionState === 0) {
            self.connectNow(self.connectionParams, false);
          }
        } else {
          outputLog("Write In Queue.  ICS " + self.isoConnectionState + " resetPending " + self.resetPending, 1, self.connectionID);
        }
        outputLog("We are calling back our readDoneCallback.", 1, self.connectionID);
        if (typeof self.readDoneCallback === "function") {
          self.readDoneCallback(anyBadQualities, dataObject);
        }
        if (!self.isReading() && self.writeInQueue) {
          outputLog("SendWritePacket called because write was queued.", 0, self.connectionID);
          self.sendWritePacket();
        }
      } else {
        self.sendReadPacket();
      }
    };
    NodeS7.prototype.onClientDisconnect = function() {
      var self = this;
      outputLog("ISO-on-TCP connection DISCONNECTED.", 0, self.connectionID);
      if (!self.connectCBIssued && typeof self.connectCallback === "function") {
        self.connectCBIssued = true;
        self.connectCallback("Error - TCP connected, ISO didn't");
      }
      self.connectionReset();
    };
    NodeS7.prototype.onClientClose = function() {
      var self = this;
      self.connectionReset();
      if (self.dropConnectionCallback) {
        self.dropConnectionCallback();
        self.dropConnectionCallback = null;
        clearTimeout(self.dropConnectionTimer);
      }
    };
    NodeS7.prototype.connectionReset = function() {
      var self = this;
      self.isoConnectionState = 0;
      self.resetPending = true;
      outputLog("ConnectionReset has been called to set the reset as pending", 0, self.connectionID);
      if (!self.isReading() && !self.isWriting() && !self.writeInQueue && typeof self.resetTimeout === "undefined") {
        self.resetTimeout = setTimeout(function() {
          outputLog("Timed reset has happened. Ideally this would never be called as reset should be completed when done r/w.", 0, self.connectionID);
          self.resetNow.apply(self, arguments);
        }, 3500);
      }
    };
    NodeS7.prototype.resetNow = function() {
      var self = this;
      self.isoConnectionState = 0;
      self.isoclient.end();
      outputLog("ResetNOW is happening", 0, self.connectionID);
      self.resetPending = false;
      if (typeof self.resetTimeout !== "undefined") {
        clearTimeout(self.resetTimeout);
        self.resetTimeout = void 0;
        outputLog("Clearing an earlier scheduled reset", 0, self.connectionID);
      }
    };
    NodeS7.prototype.connectionCleanup = function() {
      var self = this;
      self.isoConnectionState = 0;
      outputLog("Connection cleanup is happening", 0, self.connectionID);
      if (typeof self.isoclient !== "undefined") {
        self.isoclient.destroy();
        self.isoclient.removeAllListeners("data");
        self.isoclient.removeAllListeners("error");
        self.isoclient.removeAllListeners("connect");
        self.isoclient.removeAllListeners("end");
        self.isoclient.removeAllListeners("close");
        self.isoclient.on("error", function() {
          outputLog("TCP socket error following connection cleanup");
        });
      }
      clearTimeout(self.connectTimeout);
      clearTimeout(self.PDUTimeout);
      self.clearReadPacketTimeouts();
      self.clearWritePacketTimeouts();
    };
    function checkRFCData(data) {
      var ret = null;
      var RFC_Version = data[0];
      var TPKT_Length = data.readInt16BE(2);
      var TPDU_Code = data[5];
      var LastDataUnit = data[6];
      if (RFC_Version !== 3 && TPDU_Code !== 240) {
        return "error";
      } else if (LastDataUnit >> 7 === 0 && TPKT_Length == data.length && data.length === 7) {
        ret = "fastACK";
      } else if (LastDataUnit >> 7 == 1 && TPKT_Length <= data.length) {
        ret = data;
      } else if (LastDataUnit >> 7 == 0 && TPKT_Length !== data.length) {
        ret = data.slice(7, data.length);
      } else {
        ret = "error";
      }
      return ret;
    }
    function S7AddrToBuffer(addrinfo, isWriting) {
      var thisBitOffset = 0, theReq = Buffer.from([18, 10, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
      theReq[3] = 2;
      if (addrinfo.datatype === "X") {
        theReq.writeUInt16BE(addrinfo.byteLength, 4);
        if (isWriting && addrinfo.arrayLength === 1) {
          theReq[3] = 1;
          thisBitOffset = addrinfo.bitOffset;
        }
      } else if (addrinfo.datatype === "TIMER" || addrinfo.datatype === "COUNTER") {
        theReq.writeUInt16BE(1, 4);
        theReq.writeUInt8(addrinfo.areaS7Code, 3);
      } else {
        theReq.writeUInt16BE(addrinfo.byteLength, 4);
      }
      theReq.writeUInt16BE(addrinfo.dbNumber, 6);
      theReq.writeUInt32BE(addrinfo.offset * 8 + thisBitOffset, 8);
      theReq[8] |= addrinfo.areaS7Code;
      return theReq;
    }
    function processS7Packet(theData, theItem, thePointer, theCID) {
      var remainingLength;
      if (typeof theData === "undefined") {
        remainingLength = 0;
        outputLog("Processing an undefined packet, likely due to timeout error", 0, theCID);
      } else if (isNaN(theItem.byteLength)) {
        outputLog("Processing an undefined packet, perhaps bad input?", 0, theCID);
        return 0;
      } else {
        remainingLength = theData.length - thePointer;
      }
      var prePointer = thePointer;
      theItem.qualityBuffer = Buffer.alloc(theItem.byteLength);
      theItem.qualityBuffer.fill(255);
      if (remainingLength < 4) {
        theItem.valid = false;
        if (typeof theData !== "undefined") {
          theItem.errCode = "Malformed Packet - Less Than 4 Bytes.  TDL" + theData.length + "TP" + thePointer + "RL" + remainingLength;
        } else {
          theItem.errCode = "Timeout error - zero length packet";
        }
        outputLog(theItem.errCode, 0, theCID);
        return 0;
      }
      var reportedDataLength;
      if (theItem.readTransportCode == 4) {
        reportedDataLength = theData.readUInt16BE(thePointer + 2) / 8;
      } else {
        reportedDataLength = theData.readUInt16BE(thePointer + 2);
      }
      var responseCode = theData[thePointer];
      var transportCode = theData[thePointer + 1];
      if (remainingLength == reportedDataLength + 2) {
        outputLog("Not last part.", 0, theCID);
      }
      if (remainingLength < reportedDataLength + 2) {
        theItem.valid = false;
        theItem.errCode = "Malformed Packet - Item Data Length and Packet Length Disagree.  RDL+2 " + (reportedDataLength + 2) + " remainingLength " + remainingLength;
        outputLog(theItem.errCode, 0, theCID);
        return 0;
      }
      if (responseCode !== 255) {
        theItem.valid = false;
        theItem.errCode = "Invalid Response Code - " + responseCode;
        outputLog(theItem.errCode, 0, theCID);
        return thePointer + reportedDataLength + 4;
      }
      if (transportCode !== theItem.readTransportCode) {
        theItem.valid = false;
        theItem.errCode = "Invalid Transport Code - " + transportCode;
        outputLog(theItem.errCode, 0, theCID);
        return thePointer + reportedDataLength + 4;
      }
      var expectedLength = theItem.byteLength;
      if (reportedDataLength !== expectedLength) {
        theItem.valid = false;
        theItem.errCode = "Invalid Response Length - Expected " + expectedLength + " but got " + reportedDataLength + " bytes.";
        outputLog(theItem.errCode, 0, theCID);
        return reportedDataLength + 2;
      }
      thePointer += 4;
      theItem.valid = true;
      theItem.byteBuffer = theData.slice(thePointer, thePointer + reportedDataLength);
      theItem.qualityBuffer.fill(192);
      thePointer += theItem.byteLength;
      if ((thePointer - prePointer) % 2) {
        thePointer += 1;
      }
      return thePointer;
    }
    function processS7WriteItem(theData, theItem, thePointer) {
      var remainingLength;
      if (!theData) {
        theItem.writeQualityBuffer.fill(255);
        theItem.valid = false;
        theItem.errCode = "We must have timed Out - we have no response to process";
        outputLog(theItem.errCode);
        return 0;
      }
      remainingLength = theData.length - thePointer;
      if (remainingLength < 1) {
        theItem.writeQualityBuffer.fill(255);
        theItem.valid = false;
        theItem.errCode = "Malformed Packet - Less Than 1 Byte.  TDL " + theData.length + " TP" + thePointer + " RL" + remainingLength;
        outputLog(theItem.errCode);
        return 0;
      }
      var writeResponse = theData.readUInt8(thePointer);
      theItem.writeResponse = writeResponse;
      if (writeResponse !== 255) {
        outputLog("Received write error of " + theItem.writeResponse + " on " + theItem.addr);
        theItem.writeQualityBuffer.fill(255);
      } else {
        theItem.writeQualityBuffer.fill(192);
      }
      return thePointer + 1;
    }
    function writePostProcess(theItem) {
      var thePointer = 0;
      if (theItem.arrayLength === 1) {
        if (theItem.writeQualityBuffer[0] === 255) {
          theItem.writeQuality = "BAD";
        } else {
          theItem.writeQuality = "OK";
        }
      } else {
        theItem.writeQuality = [];
        for (var arrayIndex = 0; arrayIndex < theItem.arrayLength; arrayIndex++) {
          if (theItem.writeQualityBuffer[thePointer] === 255) {
            theItem.writeQuality[arrayIndex] = "BAD";
          } else {
            theItem.writeQuality[arrayIndex] = "OK";
          }
          if (theItem.datatype == "X") {
            if ((arrayIndex + theItem.bitOffset + 1) % 8 === 0 || arrayIndex == theItem.arrayLength - 1) {
              thePointer += theItem.dtypelen;
            }
          } else {
            thePointer += theItem.dtypelen;
          }
        }
      }
    }
    function fromBCD(n) {
      return (n >> 4) * 10 + (n & 15);
    }
    function toBCD(n) {
      return n / 10 << 4 | n % 10;
    }
    function readDT(buffer, offset, isUTC) {
      let year = fromBCD(buffer.readUInt8(offset));
      let month = fromBCD(buffer.readUInt8(offset + 1));
      let day = fromBCD(buffer.readUInt8(offset + 2));
      let hour = fromBCD(buffer.readUInt8(offset + 3));
      let min = fromBCD(buffer.readUInt8(offset + 4));
      let sec = fromBCD(buffer.readUInt8(offset + 5));
      let ms_1 = fromBCD(buffer.readUInt8(offset + 6));
      let ms_2 = fromBCD(buffer.readUInt8(offset + 7) & 240);
      let date;
      if (isUTC) {
        date = new Date(Date.UTC(
          (year > 89 ? 1900 : 2e3) + year,
          month - 1,
          day,
          hour,
          min,
          sec,
          ms_1 * 10 + ms_2 / 10
        ));
      } else {
        date = new Date(
          (year > 89 ? 1900 : 2e3) + year,
          month - 1,
          day,
          hour,
          min,
          sec,
          ms_1 * 10 + ms_2 / 10
        );
      }
      return date;
    }
    function writeDT(date, buffer, offset, isUTC) {
      if (!(date instanceof Date)) {
        if (date > 631152e6 && date < 3786911999999) {
          date = new Date(date);
        } else {
          outputLog("Unsupported value of [" + date + "] for writing data of type DATE_AND_TIME. Skipping item");
          return;
        }
      }
      if (isUTC) {
        buffer.writeUInt8(toBCD(date.getUTCFullYear() % 100), offset);
        buffer.writeUInt8(toBCD(date.getUTCMonth() + 1), offset + 1);
        buffer.writeUInt8(toBCD(date.getUTCDate()), offset + 2);
        buffer.writeUInt8(toBCD(date.getUTCHours()), offset + 3);
        buffer.writeUInt8(toBCD(date.getUTCMinutes()), offset + 4);
        buffer.writeUInt8(toBCD(date.getUTCSeconds()), offset + 5);
        buffer.writeUInt8(toBCD(date.getUTCMilliseconds() / 10 >> 0), offset + 6);
        buffer.writeUInt8(toBCD(date.getUTCMilliseconds() % 10 * 10 + (date.getUTCDay() + 1)), offset + 7);
      } else {
        buffer.writeUInt8(toBCD(date.getFullYear() % 100), offset);
        buffer.writeUInt8(toBCD(date.getMonth() + 1), offset + 1);
        buffer.writeUInt8(toBCD(date.getDate()), offset + 2);
        buffer.writeUInt8(toBCD(date.getHours()), offset + 3);
        buffer.writeUInt8(toBCD(date.getMinutes()), offset + 4);
        buffer.writeUInt8(toBCD(date.getSeconds()), offset + 5);
        buffer.writeUInt8(toBCD(date.getMilliseconds() / 10 >> 0), offset + 6);
        buffer.writeUInt8(toBCD(date.getMilliseconds() % 10 * 10 + (date.getDay() + 1)), offset + 7);
      }
    }
    function readDTL(buffer, offset, isUTC) {
      let year = buffer.readUInt16BE(offset);
      let month = buffer.readUInt8(offset + 2);
      let day = buffer.readUInt8(offset + 3);
      let hour = buffer.readUInt8(offset + 5);
      let min = buffer.readUInt8(offset + 6);
      let sec = buffer.readUInt8(offset + 7);
      let ns = buffer.readUInt32BE(offset + 8);
      let date;
      if (isUTC) {
        date = new Date(Date.UTC(
          year,
          month - 1,
          day,
          hour,
          min,
          sec,
          ns / 1e6
        ));
      } else {
        date = new Date(
          year,
          month - 1,
          day,
          hour,
          min,
          sec,
          ns / 1e6
        );
      }
      return date;
    }
    function writeDTL(date, buffer, offset, isUTC) {
      if (!(date instanceof Date)) {
        if (date >= 0 && date < 9223382836854) {
          date = new Date(date);
        } else {
          outputLog("Unsupported value of [" + date + "] for writing data of type DATE_AND_TIME. Skipping item");
          return;
        }
      }
      if (isUTC) {
        buffer.writeUInt16BE(date.getUTCFullYear(), offset);
        buffer.writeUInt8(date.getUTCMonth() + 1, offset + 2);
        buffer.writeUInt8(date.getUTCDate(), offset + 3);
        buffer.writeUInt8(date.getUTCDay() + 1, offset + 4);
        buffer.writeUInt8(date.getUTCHours(), offset + 5);
        buffer.writeUInt8(date.getUTCMinutes(), offset + 6);
        buffer.writeUInt8(date.getUTCSeconds(), offset + 7);
        buffer.writeUInt32BE(date.getUTCMilliseconds() * 1e6, offset + 8);
      } else {
        buffer.writeUInt16BE(date.getFullYear(), offset);
        buffer.writeUInt8(date.getMonth() + 1, offset + 2);
        buffer.writeUInt8(date.getDate(), offset + 3);
        buffer.writeUInt8(date.getDay() + 1, offset + 4);
        buffer.writeUInt8(date.getHours(), offset + 5);
        buffer.writeUInt8(date.getMinutes(), offset + 6);
        buffer.writeUInt8(date.getSeconds(), offset + 7);
        buffer.writeUInt32BE(date.getMilliseconds() * 1e6, offset + 8);
      }
    }
    function processS7ReadItem(theItem) {
      var thePointer = 0;
      var strlen = 0;
      var tempString = "";
      if (theItem.arrayLength > 1) {
        if (theItem.datatype != "C" && theItem.datatype != "CHAR") {
          theItem.value = [];
          theItem.quality = [];
        } else {
          theItem.value = "";
          theItem.quality = "";
        }
        var bitShiftAmount = theItem.bitOffset;
        for (var arrayIndex = 0; arrayIndex < theItem.arrayLength; arrayIndex++) {
          if (theItem.qualityBuffer[thePointer] !== 192) {
            if (theItem.quality instanceof Array) {
              theItem.value.push(theItem.badValue());
              theItem.quality.push("BAD " + theItem.qualityBuffer[thePointer]);
            } else {
              theItem.value = theItem.badValue();
              theItem.quality = "BAD " + theItem.qualityBuffer[thePointer];
            }
          } else {
            if (theItem.quality instanceof Array) {
              theItem.quality.push("OK");
            } else {
              theItem.quality = "OK";
            }
            switch (theItem.datatype) {
              case "DT":
                theItem.value.push(readDT(theItem.byteBuffer, thePointer, false));
                break;
              case "DTZ":
                theItem.value.push(readDT(theItem.byteBuffer, thePointer, true));
                break;
              case "DTL":
                theItem.value.push(readDTL(theItem.byteBuffer, thePointer, false));
                break;
              case "DTLZ":
                theItem.value.push(readDTL(theItem.byteBuffer, thePointer, true));
                break;
              case "REAL":
                theItem.value.push(theItem.byteBuffer.readFloatBE(thePointer));
                break;
              case "LREAL":
                theItem.value.push(theItem.byteBuffer.readDoubleBE(thePointer));
                break;
              case "LINT":
                break;
              case "DWORD":
                theItem.value.push(theItem.byteBuffer.readUInt32BE(thePointer));
                break;
              case "DINT":
                theItem.value.push(theItem.byteBuffer.readInt32BE(thePointer));
                break;
              case "INT":
                theItem.value.push(theItem.byteBuffer.readInt16BE(thePointer));
                break;
              case "WORD":
                theItem.value.push(theItem.byteBuffer.readUInt16BE(thePointer));
                break;
              case "X":
                theItem.value.push(theItem.byteBuffer.readUInt8(thePointer) >> bitShiftAmount & 1 ? true : false);
                break;
              case "B":
              case "BYTE":
                theItem.value.push(theItem.byteBuffer.readUInt8(thePointer));
                break;
              case "S":
              case "STRING":
                strlen = theItem.byteBuffer.readUInt8(thePointer + 1);
                tempString = "";
                for (var charOffset = 2; charOffset < theItem.dtypelen && charOffset - 2 < strlen; charOffset++) {
                  tempString += String.fromCharCode(theItem.byteBuffer.readUInt8(thePointer + charOffset));
                }
                theItem.value.push(tempString);
                break;
              case "C":
              case "CHAR":
                theItem.value += String.fromCharCode(theItem.byteBuffer.readUInt8(thePointer));
                break;
              case "TIMER":
              case "COUNTER":
                theItem.value.push(theItem.byteBuffer.readInt16BE(thePointer));
                break;
              default:
                outputLog("Unknown data type in response - should never happen.  Should have been caught earlier.  " + theItem.datatype);
                return 0;
            }
          }
          if (theItem.datatype == "X") {
            bitShiftAmount++;
            if ((arrayIndex + theItem.bitOffset + 1) % 8 === 0 || arrayIndex == theItem.arrayLength - 1) {
              thePointer += theItem.dtypelen;
              bitShiftAmount = 0;
            }
          } else {
            thePointer += theItem.dtypelen;
          }
        }
      } else {
        if (theItem.qualityBuffer[thePointer] !== 192) {
          theItem.value = theItem.badValue();
          theItem.quality = "BAD " + theItem.qualityBuffer[thePointer];
        } else {
          theItem.quality = "OK";
          switch (theItem.datatype) {
            case "DT":
              theItem.value = readDT(theItem.byteBuffer, thePointer, false);
              break;
            case "DTZ":
              theItem.value = readDT(theItem.byteBuffer, thePointer, true);
              break;
            case "DTL":
              theItem.value = readDTL(theItem.byteBuffer, thePointer, false);
              break;
            case "DTLZ":
              theItem.value = readDTL(theItem.byteBuffer, thePointer, true);
              break;
            case "REAL":
              theItem.value = theItem.byteBuffer.readFloatBE(thePointer);
              break;
            case "LREAL":
              theItem.value = theItem.byteBuffer.readDoubleBE(thePointer);
              break;
            case "LINT":
              break;
            case "DWORD":
              theItem.value = theItem.byteBuffer.readUInt32BE(thePointer);
              break;
            case "DINT":
              theItem.value = theItem.byteBuffer.readInt32BE(thePointer);
              break;
            case "INT":
              theItem.value = theItem.byteBuffer.readInt16BE(thePointer);
              break;
            case "WORD":
              theItem.value = theItem.byteBuffer.readUInt16BE(thePointer);
              break;
            case "X":
              theItem.value = theItem.byteBuffer.readUInt8(thePointer) >> theItem.bitOffset & 1 ? true : false;
              break;
            case "B":
            case "BYTE":
              theItem.value = theItem.byteBuffer.readUInt8(thePointer);
              break;
            case "S":
            case "STRING":
              strlen = theItem.byteBuffer.readUInt8(thePointer + 1);
              theItem.value = "";
              for (var charOffset = 2; charOffset < theItem.dtypelen && charOffset - 2 < strlen; charOffset++) {
                theItem.value += String.fromCharCode(theItem.byteBuffer.readUInt8(thePointer + charOffset));
              }
              break;
            case "C":
            case "CHAR":
              theItem.value = String.fromCharCode(theItem.byteBuffer.readUInt8(thePointer));
              break;
            case "TIMER":
            case "COUNTER":
              theItem.value = theItem.byteBuffer.readInt16BE(thePointer);
              break;
            default:
              outputLog("Unknown data type in response - should never happen.  Should have been caught earlier.  " + theItem.datatype);
              return 0;
          }
        }
        thePointer += theItem.dtypelen;
      }
      if (thePointer % 2) {
        thePointer += 1;
      }
      return thePointer;
    }
    function getWriteBuffer(theItem) {
      var newBuffer;
      if (theItem.datatype === "X" && theItem.arrayLength === 1) {
        newBuffer = Buffer.alloc(2 + 3);
        newBuffer.fill(0);
        newBuffer.writeUInt16BE(1, 2);
      } else {
        newBuffer = Buffer.alloc(theItem.byteLength + 4);
        newBuffer.fill(0);
        newBuffer.writeUInt16BE(theItem.byteLength * 8, 2);
      }
      if (theItem.writeBuffer.length < theItem.byteLengthWithFill) {
        outputLog("Attempted to access part of the write buffer that wasn't there when writing an item.");
      }
      newBuffer[0] = 0;
      newBuffer[1] = theItem.writeTransportCode;
      theItem.writeBuffer.copy(newBuffer, 4, 0, theItem.byteLength);
      return newBuffer;
    }
    function bufferizeS7Item(theItem) {
      var thePointer, theByte;
      theByte = 0;
      thePointer = 0;
      if (theItem.arrayLength > 1) {
        var bitShiftAmount = theItem.bitOffset;
        for (var arrayIndex = 0; arrayIndex < theItem.arrayLength; arrayIndex++) {
          switch (theItem.datatype) {
            case "DT":
              writeDT(theItem.writeValue[arrayIndex], theItem.writeBuffer, thePointer, false);
              break;
            case "DTZ":
              writeDT(theItem.writeValue[arrayIndex], theItem.writeBuffer, thePointer, true);
              break;
            case "DTL":
              writeDTL(theItem.writeValue[arrayIndex], theItem.writeBuffer, thePointer, false);
              break;
            case "DTLZ":
              writeDTL(theItem.writeValue[arrayIndex], theItem.writeBuffer, thePointer, true);
              break;
            case "REAL":
              theItem.writeBuffer.writeFloatBE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "LREAL":
              theItem.writeBuffer.writeDoubleBE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "LINT":
              break;
            case "DWORD":
              theItem.writeBuffer.writeInt32BE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "DINT":
              theItem.writeBuffer.writeInt32BE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "INT":
              theItem.writeBuffer.writeInt16BE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "WORD":
              theItem.writeBuffer.writeUInt16BE(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "X":
              theByte = theByte | (theItem.writeValue[arrayIndex] === true ? 1 : 0) << bitShiftAmount;
              theItem.writeBuffer.writeUInt8(theByte, thePointer);
              bitShiftAmount++;
              break;
            case "B":
            case "BYTE":
              theItem.writeBuffer.writeUInt8(theItem.writeValue[arrayIndex], thePointer);
              break;
            case "C":
            case "CHAR":
              theItem.writeBuffer.writeUInt8(theItem.writeValue.charCodeAt(arrayIndex), thePointer);
              break;
            case "S":
            case "STRING":
              theItem.writeBuffer.writeUInt8(theItem.dtypelen - 2, thePointer);
              theItem.writeBuffer.writeUInt8(Math.min(theItem.dtypelen - 2, theItem.writeValue[arrayIndex].length), thePointer + 1);
              for (var charOffset = 2; charOffset < theItem.dtypelen; charOffset++) {
                if (charOffset < theItem.writeValue[arrayIndex].length + 2) {
                  theItem.writeBuffer.writeUInt8(theItem.writeValue[arrayIndex].charCodeAt(charOffset - 2), thePointer + charOffset);
                } else {
                  theItem.writeBuffer.writeUInt8(32, thePointer + charOffset);
                }
              }
              break;
            case "TIMER":
            case "COUNTER":
              theItem.writeBuffer.writeInt16BE(theItem.writeValue[arrayIndex], thePointer);
              break;
            default:
              outputLog("Unknown data type when preparing array write packet - should never happen.  Should have been caught earlier.  " + theItem.datatype);
              return 0;
          }
          if (theItem.datatype == "X") {
            if ((arrayIndex + theItem.bitOffset + 1) % 8 === 0 || arrayIndex == theItem.arrayLength - 1) {
              thePointer += theItem.dtypelen;
              bitShiftAmount = 0;
              theByte = 0;
            }
          } else {
            thePointer += theItem.dtypelen;
          }
        }
      } else {
        switch (theItem.datatype) {
          case "DT":
            writeDT(theItem.writeValue, theItem.writeBuffer, thePointer, false);
            break;
          case "DTZ":
            writeDT(theItem.writeValue, theItem.writeBuffer, thePointer, true);
            break;
          case "DTL":
            writeDTL(theItem.writeValue, theItem.writeBuffer, thePointer, false);
            break;
          case "DTLZ":
            writeDTL(theItem.writeValue, theItem.writeBuffer, thePointer, true);
            break;
          case "REAL":
            theItem.writeBuffer.writeFloatBE(theItem.writeValue, thePointer);
            break;
          case "LREAL":
            theItem.writeBuffer.writeDoubleBE(theItem.writeValue, thePointer);
            break;
          case "LINT":
            break;
          case "DWORD":
            theItem.writeBuffer.writeUInt32BE(theItem.writeValue, thePointer);
            break;
          case "DINT":
            theItem.writeBuffer.writeInt32BE(theItem.writeValue, thePointer);
            break;
          case "INT":
            theItem.writeBuffer.writeInt16BE(theItem.writeValue, thePointer);
            break;
          case "WORD":
            theItem.writeBuffer.writeUInt16BE(theItem.writeValue, thePointer);
            break;
          case "X":
            theItem.writeBuffer.writeUInt8(theItem.writeValue === true ? 1 : 0, thePointer);
            break;
          case "B":
          case "BYTE":
            theItem.writeBuffer.writeUInt8(theItem.writeValue, thePointer);
            break;
          case "C":
          case "CHAR":
            theItem.writeBuffer.writeUInt8(theItem.writeValue.charCodeAt(0), thePointer);
            break;
          case "S":
          case "STRING":
            theItem.writeBuffer.writeUInt8(theItem.dtypelen - 2, thePointer);
            theItem.writeBuffer.writeUInt8(Math.min(theItem.dtypelen - 2, theItem.writeValue.length), thePointer + 1);
            for (var charOffset = 2; charOffset < theItem.dtypelen; charOffset++) {
              if (charOffset < theItem.writeValue.length + 2) {
                theItem.writeBuffer.writeUInt8(theItem.writeValue.charCodeAt(charOffset - 2), thePointer + charOffset);
              } else {
                theItem.writeBuffer.writeUInt8(32, thePointer + charOffset);
              }
            }
            break;
          case "TIMER":
          case "COUNTER":
            theItem.writeBuffer.writeInt16BE(theItem.writeValue, thePointer);
            break;
          default:
            outputLog("Unknown data type in write prepare - should never happen.  Should have been caught earlier.  " + theItem.datatype);
            return 0;
        }
        thePointer += theItem.dtypelen;
      }
      return void 0;
    }
    function stringToS7Addr(addr, useraddr, cParam) {
      "use strict";
      var theItem, splitString, splitString2;
      if (useraddr === "_COMMERR") {
        return void 0;
      }
      theItem = new S7Item();
      splitString = addr.split(",");
      if (splitString.length === 0 || splitString.length > 2) {
        outputLog("Error - String Couldn't Split Properly.");
        return void 0;
      }
      if (splitString.length > 1) {
        theItem.addrtype = "DB";
        splitString2 = splitString[1].split(".");
        theItem.datatype = splitString2[0].replace(/[0-9]/gi, "").toUpperCase();
        if (theItem.datatype === "X" && splitString2.length === 3) {
          theItem.arrayLength = parseInt(splitString2[2], 10);
        } else if ((theItem.datatype === "S" || theItem.datatype === "STRING") && splitString2.length === 3) {
          theItem.dtypelen = parseInt(splitString2[1], 10) + 2;
          theItem.arrayLength = parseInt(splitString2[2], 10);
        } else if ((theItem.datatype === "S" || theItem.datatype === "STRING") && splitString2.length === 2) {
          theItem.dtypelen = parseInt(splitString2[1], 10) + 2;
          theItem.arrayLength = 1;
        } else if (theItem.datatype !== "X" && splitString2.length === 2) {
          theItem.arrayLength = parseInt(splitString2[1], 10);
        } else {
          theItem.arrayLength = 1;
        }
        if (theItem.arrayLength <= 0) {
          outputLog("Zero length arrays not allowed, returning undefined");
          return void 0;
        }
        theItem.dbNumber = parseInt(splitString[0].replace(/[A-z]/gi, ""), 10);
        theItem.offset = parseInt(splitString2[0].replace(/[A-z]/gi, ""), 10);
        if (splitString2.length > 1 && theItem.datatype === "X") {
          theItem.bitOffset = parseInt(splitString2[1], 10);
          if (theItem.bitOffset > 7) {
            outputLog("Invalid bit offset specified for address " + addr);
            return void 0;
          }
        }
      } else {
        splitString2 = addr.split(".");
        switch (splitString2[0].replace(/[0-9]/gi, "")) {
          /* We do have the memory areas:
            "input", "peripheral input", "output", "peripheral output", ",marker", "counter" and "timer" as I, PI, Q, PQ, M, C and T.
             Datablocks are handles somewere else.
             We do have the data types:
             "bit", "byte", "char", "word", "int16", "dword", "int32", "real" as X, B, C, W, I, DW, DI and R
             What about "uint16", "uint32"
          */
          /* All styles of peripheral IOs (no bit access allowed) */
          case "PIB":
          case "PEB":
          case "PQB":
          case "PAB":
            theItem.addrtype = "P";
            theItem.datatype = "BYTE";
            break;
          case "PIC":
          case "PEC":
          case "PQC":
          case "PAC":
            theItem.addrtype = "P";
            theItem.datatype = "CHAR";
            break;
          case "PIW":
          case "PEW":
          case "PQW":
          case "PAW":
            theItem.addrtype = "P";
            theItem.datatype = "WORD";
            break;
          case "PII":
          case "PEI":
          case "PQI":
          case "PAI":
            theItem.addrtype = "P";
            theItem.datatype = "INT";
            break;
          case "PID":
          case "PED":
          case "PQD":
          case "PAD":
            theItem.addrtype = "P";
            theItem.datatype = "DWORD";
            break;
          case "PIDI":
          case "PEDI":
          case "PQDI":
          case "PADI":
            theItem.addrtype = "P";
            theItem.datatype = "DINT";
            break;
          case "PIR":
          case "PER":
          case "PQR":
          case "PAR":
            theItem.addrtype = "P";
            theItem.datatype = "REAL";
            break;
          /* All styles of standard inputs (in oposit to peripheral inputs) */
          case "I":
          case "E":
            theItem.addrtype = "I";
            theItem.datatype = "X";
            break;
          case "IB":
          case "EB":
            theItem.addrtype = "I";
            theItem.datatype = "BYTE";
            break;
          case "IC":
          case "EC":
            theItem.addrtype = "I";
            theItem.datatype = "CHAR";
            break;
          case "IW":
          case "EW":
            theItem.addrtype = "I";
            theItem.datatype = "WORD";
            break;
          case "II":
          case "EI":
            theItem.addrtype = "I";
            theItem.datatype = "INT";
            break;
          case "ID":
          case "ED":
            theItem.addrtype = "I";
            theItem.datatype = "DWORD";
            break;
          case "IDI":
          case "EDI":
            theItem.addrtype = "I";
            theItem.datatype = "DINT";
            break;
          case "IR":
          case "ER":
            theItem.addrtype = "I";
            theItem.datatype = "REAL";
            break;
          case "ILR":
          case "ELR":
            theItem.addrtype = "I";
            theItem.datatype = "LREAL";
            break;
          case "ILI":
          case "ELI":
            theItem.addrtype = "I";
            theItem.datatype = "LINT";
            break;
          /* All styles of standard outputs (in oposit to peripheral outputs) */
          case "Q":
          case "A":
            theItem.addrtype = "Q";
            theItem.datatype = "X";
            break;
          case "QB":
          case "AB":
            theItem.addrtype = "Q";
            theItem.datatype = "BYTE";
            break;
          case "QC":
          case "AC":
            theItem.addrtype = "Q";
            theItem.datatype = "CHAR";
            break;
          case "QW":
          case "AW":
            theItem.addrtype = "Q";
            theItem.datatype = "WORD";
            break;
          case "QI":
          case "AI":
            theItem.addrtype = "Q";
            theItem.datatype = "INT";
            break;
          case "QD":
          case "AD":
            theItem.addrtype = "Q";
            theItem.datatype = "DWORD";
            break;
          case "QDI":
          case "ADI":
            theItem.addrtype = "Q";
            theItem.datatype = "DINT";
            break;
          case "QR":
          case "AR":
            theItem.addrtype = "Q";
            theItem.datatype = "REAL";
            break;
          case "QLR":
          case "ALR":
            theItem.addrtype = "Q";
            theItem.datatype = "LREAL";
            break;
          case "QLI":
          case "ALI":
            theItem.addrtype = "Q";
            theItem.datatype = "LINT";
            break;
          /* All styles of marker */
          case "M":
            theItem.addrtype = "M";
            theItem.datatype = "X";
            break;
          case "MB":
            theItem.addrtype = "M";
            theItem.datatype = "BYTE";
            break;
          case "MC":
            theItem.addrtype = "M";
            theItem.datatype = "CHAR";
            break;
          case "MW":
            theItem.addrtype = "M";
            theItem.datatype = "WORD";
            break;
          case "MI":
            theItem.addrtype = "M";
            theItem.datatype = "INT";
            break;
          case "MD":
            theItem.addrtype = "M";
            theItem.datatype = "DWORD";
            break;
          case "MDI":
            theItem.addrtype = "M";
            theItem.datatype = "DINT";
            break;
          case "MR":
            theItem.addrtype = "M";
            theItem.datatype = "REAL";
            break;
          case "MLR":
            theItem.addrtype = "M";
            theItem.datatype = "LREAL";
            break;
          case "MLI":
            theItem.addrtype = "M";
            theItem.datatype = "LINT";
            break;
          /* Timer */
          case "T":
            theItem.addrtype = "T";
            theItem.datatype = "TIMER";
            break;
          /* Counter */
          case "C":
            theItem.addrtype = "C";
            theItem.datatype = "COUNTER";
            break;
          default:
            outputLog("Failed to find a match for " + splitString2[0]);
            return void 0;
        }
        theItem.bitOffset = 0;
        if (splitString2.length > 1 && theItem.datatype === "X") {
          theItem.bitOffset = parseInt(splitString2[1].replace(/[A-z]/gi, ""), 10);
          if (splitString2.length > 2) {
            theItem.arrayLength = parseInt(splitString2[2].replace(/[A-z]/gi, ""), 10);
          } else {
            theItem.arrayLength = 1;
          }
        } else if (splitString2.length > 1 && theItem.datatype !== "X") {
          theItem.arrayLength = parseInt(splitString2[1].replace(/[A-z]/gi, ""), 10);
        } else {
          theItem.arrayLength = 1;
        }
        theItem.dbNumber = 0;
        theItem.offset = parseInt(splitString2[0].replace(/[A-z]/gi, ""), 10);
      }
      if (theItem.datatype === "DI") {
        theItem.datatype = "DINT";
      }
      if (theItem.datatype === "I") {
        theItem.datatype = "INT";
      }
      if (theItem.datatype === "DW" || theItem.datatype === "DWT") {
        theItem.datatype = "DWORD";
      }
      if (theItem.datatype === "WDT") {
        if (cParam.wdtAsUTC) {
          theItem.datatype = "DTZ";
        } else {
          theItem.datatype = "DT";
        }
      }
      if (theItem.datatype === "W") {
        theItem.datatype = "WORD";
      }
      if (theItem.datatype === "R") {
        theItem.datatype = "REAL";
      }
      if (theItem.datatype === "LR") {
        theItem.datatype = "LREAL";
      }
      if (theItem.datatype === "LI") {
        theItem.datatype = "LINT";
      }
      switch (theItem.datatype) {
        case "DTL":
        case "DTLZ":
          theItem.dtypelen = 12;
          break;
        case "LREAL":
        case "LINT":
        case "DT":
        case "DTZ":
          theItem.dtypelen = 8;
          break;
        case "REAL":
        case "DWORD":
        case "DINT":
          theItem.dtypelen = 4;
          break;
        case "INT":
        case "WORD":
        case "TIMER":
        case "COUNTER":
          theItem.dtypelen = 2;
          break;
        case "X":
        case "B":
        case "C":
        case "BYTE":
        case "CHAR":
          theItem.dtypelen = 1;
          break;
        case "S":
        case "STRING":
          break;
        default:
          outputLog("Unknown data type " + theItem.datatype);
          return void 0;
      }
      theItem.readTransportCode = 4;
      switch (theItem.addrtype) {
        case "DB":
        case "DI":
          theItem.areaS7Code = 132;
          break;
        case "I":
        case "E":
          theItem.areaS7Code = 129;
          break;
        case "Q":
        case "A":
          theItem.areaS7Code = 130;
          break;
        case "M":
          theItem.areaS7Code = 131;
          break;
        case "P":
          theItem.areaS7Code = 128;
          break;
        case "C":
          theItem.areaS7Code = 28;
          theItem.readTransportCode = 9;
          break;
        case "T":
          theItem.areaS7Code = 29;
          theItem.readTransportCode = 9;
          break;
        default:
          outputLog("Unknown memory area entered - " + theItem.addrtype);
          return void 0;
      }
      if (theItem.datatype === "X" && theItem.arrayLength === 1) {
        theItem.writeTransportCode = 3;
      } else {
        theItem.writeTransportCode = theItem.readTransportCode;
      }
      theItem.addr = addr;
      if (useraddr === void 0) {
        theItem.useraddr = addr;
      } else {
        theItem.useraddr = useraddr;
      }
      if (theItem.datatype === "X") {
        theItem.byteLength = Math.ceil((theItem.bitOffset + theItem.arrayLength) / 8);
      } else {
        theItem.byteLength = theItem.arrayLength * theItem.dtypelen;
      }
      theItem.byteLengthWithFill = theItem.byteLength;
      if (theItem.byteLengthWithFill % 2) {
        theItem.byteLengthWithFill += 1;
      }
      return theItem;
    }
    function S7Packet() {
      this.seqNum = void 0;
      this.itemList = void 0;
      this.reqTime = void 0;
      this.sent = false;
      this.rcvd = false;
      this.timeoutError = void 0;
      this.timeout = void 0;
    }
    function S7Item() {
      this.addr = void 0;
      this.useraddr = void 0;
      this.addrtype = void 0;
      this.datatype = void 0;
      this.dbNumber = void 0;
      this.bitOffset = void 0;
      this.offset = void 0;
      this.arrayLength = void 0;
      this.dtypelen = void 0;
      this.areaS7Code = void 0;
      this.byteLength = void 0;
      this.byteLengthWithFill = void 0;
      this.readTransportCode = void 0;
      this.writeTransportCode = void 0;
      this.byteBuffer = Buffer.alloc(8192);
      this.writeBuffer = Buffer.alloc(8192);
      this.qualityBuffer = Buffer.alloc(8192);
      this.writeQualityBuffer = Buffer.alloc(8192);
      this.value = void 0;
      this.writeValue = void 0;
      this.valid = false;
      this.errCode = void 0;
      this.part = void 0;
      this.maxPart = void 0;
      this.isOptimized = false;
      this.resultReference = void 0;
      this.itemReference = void 0;
      this.clone = function() {
        var newObj = new S7Item();
        for (var i in this) {
          if (i == "clone") continue;
          newObj[i] = this[i];
        }
        return newObj;
      };
      this.badValue = function() {
        switch (this.datatype) {
          case "DT":
          case "DTZ":
          case "DTL":
          case "DTLZ":
            return /* @__PURE__ */ new Date(NaN);
          case "REAL":
          case "LREAL":
            return 0;
          case "DWORD":
          case "DINT":
          case "INT":
          case "LINT":
          case "WORD":
          case "B":
          case "BYTE":
          case "TIMER":
          case "COUNTER":
            return 0;
          case "X":
            return false;
          case "C":
          case "CHAR":
          case "S":
          case "STRING":
            return "";
          default:
            outputLog("Unknown data type when figuring out bad value - should never happen.  Should have been caught earlier.  " + this.datatype);
            return 0;
        }
      };
    }
    function itemListSorter(a, b) {
      if (a.areaS7Code < b.areaS7Code) {
        return -1;
      }
      if (a.areaS7Code > b.areaS7Code) {
        return 1;
      }
      if (a.addrtype === "DB") {
        if (a.dbNumber < b.dbNumber) {
          return -1;
        }
        if (a.dbNumber > b.dbNumber) {
          return 1;
        }
      }
      if (a.offset < b.offset) {
        return -1;
      }
      if (a.offset > b.offset) {
        return 1;
      }
      if (a.bitOffset < b.bitOffset) {
        return -1;
      }
      if (a.bitOffset > b.bitOffset) {
        return 1;
      }
      if (a.byteLength > b.byteLength) {
        return -1;
      }
      if (a.byteLength < b.byteLength) {
        return 1;
      }
    }
    function doNothing(arg) {
      return arg;
    }
    function isQualityOK(obj) {
      if (typeof obj === "string") {
        if (obj !== "OK") {
          return false;
        }
      } else if (Array.isArray(obj)) {
        for (var i = 0; i < obj.length; i++) {
          if (typeof obj[i] !== "string" || obj[i] !== "OK") {
            return false;
          }
        }
      }
      return true;
    }
    function outputLog(txt, debugLevel, id) {
      if (silentMode) return;
      var idtext;
      if (typeof id === "undefined") {
        idtext = "";
      } else {
        idtext = " " + id;
      }
      if (typeof debugLevel === "undefined" || effectiveDebugLevel >= debugLevel) {
        console.log("[" + process.hrtime() + idtext + "] " + util.format(txt));
      }
    }
  }
});

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (data instanceof ArrayBuffer) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = Symbol("kDone");
    var kRun = Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = Symbol("permessage-deflate");
    var kTotalLength = Symbol("total-length");
    var kCallback = Symbol("callback");
    var kBuffers = Symbol("buffers");
    var kError = Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num = +value;
                if (!Number.isInteger(num) || num < 8 || num > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num = +value;
              if (!Number.isInteger(num) || num < 8 || num > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = Symbol("kCode");
    var kData = Symbol("kData");
    var kError = Symbol("kError");
    var kMessage = Symbol("kMessage");
    var kReason = Symbol("kReason");
    var kTarget = Symbol("kTarget");
    var kType = Symbol("kType");
    var kWasClean = Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var https = require("https");
    var http2 = require("http");
    var net = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter2 {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var http2 = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter2 {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== 13 && version !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// gateway/index.js
var index_exports = {};
__export(index_exports, {
  iniciarGateway: () => iniciarGateway
});
module.exports = __toCommonJS(index_exports);
var import_node_path4 = __toESM(require("node:path"), 1);
var import_node_fs4 = __toESM(require("node:fs"), 1);
var import_node_url = require("node:url");

// gateway/config.js
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var CONFIG_PADRAO = {
  porta: 3e3,
  // CLP da estação Estoque (Siemens S7-1200) — mesmos dados do "s7 endpoint" do Node-RED da planta
  clp: { ip: "192.168.150.10", porta: 102, rack: 0, slot: 1, intervaloMs: 500, timeoutMs: 3e3 },
  // MES (Elipse F4) — pedidos e status
  mes: { url: "http://192.168.150.200:5678", intervaloMs: 2e3, timeoutMs: 5e3 },
  // Gestor de Estoque — usuário e senha do Manual de Operação N2, pág. 196
  gestor: { url: "http://192.168.150.200:8080", usuario: "Auttom", senha: "12345", intervaloMs: 3e3, timeoutMs: 5e3 },
  // Criação de pedidos pela tela
  pedidos: { habilitado: true, productionLineId: 1, prioridade: 0, prazoHoras: 1 },
  // Onde o gateway guarda a conferência manual do magazine
  pastaDados: "./dados",
  // Pasta com a página já compilada (a versão Planta serve a tela por aqui)
  pastaPagina: null
};
function mesclar(base, extra) {
  const saida = { ...base };
  for (const [chave, valor] of Object.entries(extra ?? {})) {
    saida[chave] = valor && typeof valor === "object" && !Array.isArray(valor) && base[chave] && typeof base[chave] === "object" ? mesclar(base[chave], valor) : valor;
  }
  return saida;
}
function carregarConfig(pasta = process.cwd(), extra = {}) {
  const arquivo = import_node_path.default.join(pasta, "config.json");
  let doArquivo = {};
  if (import_node_fs.default.existsSync(arquivo)) {
    try {
      doArquivo = JSON.parse(import_node_fs.default.readFileSync(arquivo, "utf8"));
    } catch (e) {
      throw new Error(`O arquivo ${arquivo} n\xE3o \xE9 um JSON v\xE1lido: ${e.message}`);
    }
  }
  const config = mesclar(mesclar(CONFIG_PADRAO, doArquivo), extra);
  config.pastaDados = import_node_path.default.resolve(pasta, config.pastaDados);
  if (config.pastaPagina) config.pastaPagina = import_node_path.default.resolve(pasta, config.pastaPagina);
  config.arquivoConfig = import_node_fs.default.existsSync(arquivo) ? arquivo : null;
  return config;
}

// gateway/fontes/clp.js
var import_nodes7 = __toESM(require_nodeS7(), 1);

// gateway/log.js
var CORES = { info: "\x1B[36m", ok: "\x1B[32m", aviso: "\x1B[33m", erro: "\x1B[31m" };
var FIM = "\x1B[0m";
var silencioso = false;
function escrever(nivel, origem, mensagem) {
  if (silencioso) return;
  const d = /* @__PURE__ */ new Date();
  const hora = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  const cor = process.stdout.isTTY ? CORES[nivel] ?? "" : "";
  const fim = process.stdout.isTTY ? FIM : "";
  console.log(`${cor}[${hora}] ${origem.padEnd(8)} ${mensagem}${fim}`);
}
var log = {
  info: (origem, msg) => escrever("info", origem, msg),
  ok: (origem, msg) => escrever("ok", origem, msg),
  aviso: (origem, msg) => escrever("aviso", origem, msg),
  erro: (origem, msg) => escrever("erro", origem, msg)
};

// gateway/fontes/status.js
var StatusFonte = class {
  constructor(nome, endereco) {
    this.nome = nome;
    this.endereco = endereco;
    this.conectado = false;
    this.ultimoSucesso = null;
    this.ultimoErro = null;
    this.mensagemErro = null;
    this.ouvintes = /* @__PURE__ */ new Set();
  }
  sucesso() {
    const mudou = !this.conectado;
    this.conectado = true;
    this.mensagemErro = null;
    this.ultimoSucesso = (/* @__PURE__ */ new Date()).toISOString();
    if (mudou) {
      log.ok(this.nome, `conectado (${this.endereco})`);
      this.avisar();
    }
  }
  falha(erro2) {
    const mensagem = erro2?.message ?? String(erro2);
    const caiu = this.conectado || this.ultimoErro === null;
    this.conectado = false;
    this.ultimoErro = (/* @__PURE__ */ new Date()).toISOString();
    this.mensagemErro = mensagem;
    if (caiu) log.erro(this.nome, `sem conex\xE3o (${this.endereco}): ${mensagem}`);
    if (caiu) this.avisar();
  }
  aoMudar(fn) {
    this.ouvintes.add(fn);
    return () => this.ouvintes.delete(fn);
  }
  avisar() {
    for (const fn of this.ouvintes) fn(this.resumo());
  }
  resumo() {
    return {
      nome: this.nome,
      endereco: this.endereco,
      conectado: this.conectado,
      ultimoSucesso: this.ultimoSucesso,
      ultimoErro: this.ultimoErro,
      mensagemErro: this.mensagemErro
    };
  }
};

// gateway/fontes/variaveis-db9.js
var VARIAVEIS_DB9 = {
  // Status da estação
  ocupado: "DB9,X100.0",
  aguardando: "DB9,X100.1",
  manual: "DB9,X100.2",
  emergencia: "DB9,X100.3",
  emergenciaAtivada: "DB9,X110.0",
  comutadorAutomatico: "DB9,X110.1",
  condicaoIniciar: "DB9,X110.6",
  // Eixos
  homeVertical: "DB9,X110.2",
  homeGiro: "DB9,X110.3",
  servoVertical: "DB9,X110.4",
  servoGiro: "DB9,X110.5",
  // Ordem de produção
  numeroOP: "DB9,I96",
  cancelOP: "DB9,X98.0",
  finishOP: "DB9,X98.1",
  startOP: "DB9,X98.2",
  recebidoOP: "DB9,X00.0",
  // Guardar / retirar bloco
  pedirPosicao: "DB9,X102.0",
  posicaoEstoque: "DB9,I104",
  adicionarEstoque: "DB9,X106.0",
  removerEstoque: "DB9,X106.1",
  retornoEstoqueCheio: "DB9,X106.2",
  corGuardarEstoque: "DB9,I108",
  // Pedido que o Node-RED carregou no CLP (serve para confirmar que o pedido chegou à máquina)
  iniciarPedido: "DB9,X62.0",
  numeroPedido: "DB9,I56",
  andares: "DB9,I58",
  posicaoEstoqueAndar1: "DB9,I04",
  posicaoEstoqueAndar2: "DB9,I22",
  posicaoEstoqueAndar3: "DB9,I40",
  corAndar1: "DB9,I02",
  corAndar2: "DB9,I20",
  corAndar3: "DB9,I38"
};
function paraNodes7(endereco) {
  const [bloco, resto] = endereco.split(",");
  const m = /^([A-Z]+)(\d+(?:\.\d+)?)$/.exec(resto);
  if (!m) throw new Error(`Endere\xE7o inv\xE1lido: ${endereco}`);
  const tipo = { I: "INT", B: "BYTE", W: "WORD", X: "X" }[m[1]] ?? m[1];
  const numero = m[1] === "X" ? m[2].replace(/^0+(?=\d)/, "") : String(Number(m[2]));
  return `${bloco},${tipo}${numero}`;
}
function leituraParaEstado(v) {
  const n = (x) => Number(x) || 0;
  const b = (x) => x === true;
  return {
    status: {
      ocupado: b(v.ocupado),
      aguardando: b(v.aguardando),
      manual: b(v.manual),
      emergencia: b(v.emergencia),
      emergenciaAtivada: b(v.emergenciaAtivada),
      comutadorAutomatico: b(v.comutadorAutomatico),
      condicaoIniciar: b(v.condicaoIniciar)
    },
    eixos: {
      // ATENÇÃO: no DB9 esses bits valem 1 quando FALTA fazer o home / ligar o servo
      // (é assim que o assistente de partida do Node-RED os usa: "habilitar homing", "habilitar servos").
      // Aqui já vão invertidos: true = home feito / servo ligado — igual aos botões verdes da IHM.
      homeVertical: !b(v.homeVertical),
      homeGiro: !b(v.homeGiro),
      servoVertical: !b(v.servoVertical),
      servoGiro: !b(v.servoGiro)
    },
    ordem: { numeroOP: n(v.numeroOP), startOP: b(v.startOP), finishOP: b(v.finishOP), cancelOP: b(v.cancelOP) },
    guardar: {
      pedirPosicao: b(v.pedirPosicao),
      posicaoEstoque: n(v.posicaoEstoque),
      adicionarEstoque: b(v.adicionarEstoque),
      removerEstoque: b(v.removerEstoque),
      retornoEstoqueCheio: b(v.retornoEstoqueCheio),
      corGuardarEstoque: n(v.corGuardarEstoque)
    },
    pedidoNoClp: {
      numeroPedido: n(v.numeroPedido),
      andares: n(v.andares),
      iniciarPedido: b(v.iniciarPedido),
      posicoes: [n(v.posicaoEstoqueAndar1), n(v.posicaoEstoqueAndar2), n(v.posicaoEstoqueAndar3)],
      cores: [n(v.corAndar1), n(v.corAndar2), n(v.corAndar3)]
    }
  };
}

// gateway/fontes/clp.js
var FonteClp = class {
  /**
   * @param {object} cfg   config.clp
   * @param {object} [opcoes] criarConexao: fábrica da conexão (só os testes trocam)
   */
  constructor(cfg, { criarConexao = () => new import_nodes7.default({ silent: true }) } = {}) {
    this.cfg = cfg;
    this.criarConexao = criarConexao;
    this.status = new StatusFonte("CLP", `${cfg.ip}:${cfg.porta} (rack ${cfg.rack}, slot ${cfg.slot})`);
    this.ouvintes = /* @__PURE__ */ new Set();
    this.conexao = null;
    this.timer = null;
    this.parado = true;
    this.lendo = false;
    this.ultimaLeitura = null;
    this.traducao = Object.fromEntries(Object.entries(VARIAVEIS_DB9).map(([nome, end]) => [nome, paraNodes7(end)]));
  }
  aoLer(fn) {
    this.ouvintes.add(fn);
    return () => this.ouvintes.delete(fn);
  }
  iniciar() {
    this.parado = false;
    this.conectar();
  }
  parar() {
    this.parado = true;
    clearTimeout(this.timer);
    this.descartarConexao();
  }
  descartarConexao() {
    const c = this.conexao;
    this.conexao = null;
    if (c) {
      try {
        c.dropConnection(() => {
        });
      } catch {
      }
    }
  }
  agendar(fn, ms) {
    clearTimeout(this.timer);
    if (!this.parado) this.timer = setTimeout(fn, ms);
  }
  conectar() {
    if (this.parado) return;
    this.descartarConexao();
    const conexao = this.criarConexao();
    this.conexao = conexao;
    let respondeu = false;
    const limite = setTimeout(() => {
      if (respondeu) return;
      respondeu = true;
      this.status.falha(new Error(`o CLP n\xE3o respondeu em ${this.cfg.timeoutMs} ms`));
      this.agendar(() => this.conectar(), 3e3);
    }, this.cfg.timeoutMs + 500);
    conexao.initiateConnection(
      { host: this.cfg.ip, port: this.cfg.porta, rack: this.cfg.rack, slot: this.cfg.slot, timeout: this.cfg.timeoutMs },
      (erro2) => {
        if (respondeu) return;
        respondeu = true;
        clearTimeout(limite);
        if (erro2) {
          this.status.falha(new Error(`n\xE3o foi poss\xEDvel conectar: ${descreverErro(erro2)}`));
          this.agendar(() => this.conectar(), 3e3);
          return;
        }
        conexao.setTranslationCB((nome) => this.traducao[nome]);
        conexao.addItems(Object.keys(this.traducao));
        this.ler();
      }
    );
  }
  ler() {
    if (this.parado || !this.conexao || this.lendo) return;
    this.lendo = true;
    const conexao = this.conexao;
    conexao.readAllItems((algumaFalha, valores) => {
      this.lendo = false;
      if (conexao !== this.conexao) return;
      if (algumaFalha) {
        const ruins = Object.entries(valores ?? {}).filter(([, v]) => typeof v === "string" && v.startsWith("BAD")).map(([k]) => `${k} (${VARIAVEIS_DB9[k]})`);
        this.status.falha(
          new Error(ruins.length ? `leitura inv\xE1lida de ${ruins.slice(0, 4).join(", ")}${ruins.length > 4 ? "\u2026" : ""}` : "falha na leitura")
        );
        this.agendar(() => this.conectar(), 3e3);
        return;
      }
      this.ultimaLeitura = valores;
      this.status.sucesso();
      for (const fn of this.ouvintes) fn(valores);
      this.agendar(() => this.ler(), this.cfg.intervaloMs);
    });
  }
};
var CODIGOS = {
  ETIMEDOUT: 'tempo esgotado (o CLP n\xE3o respondeu: confira o Wi-Fi "Smart 4.0" e se a esta\xE7\xE3o est\xE1 ligada)',
  EHOSTUNREACH: "endere\xE7o inalcan\xE7\xE1vel (este PC n\xE3o est\xE1 na rede da planta?)",
  ENETUNREACH: "rede inalcan\xE7\xE1vel (este PC n\xE3o est\xE1 na rede da planta?)",
  ECONNREFUSED: "conex\xE3o recusada na porta 102 (CLP ligado, mas sem S7 liberado?)",
  ECONNRESET: "o CLP fechou a conex\xE3o (acesso PUT/GET liberado no CLP? rack/slot certos?)",
  EADDRNOTAVAIL: "endere\xE7o indispon\xEDvel (este PC n\xE3o est\xE1 na rede da planta?)"
};
function descreverErro(erro2) {
  if (!erro2) return "erro desconhecido";
  if (typeof erro2 === "string") return erro2;
  const codigo = erro2.code ?? erro2.errno;
  if (codigo && CODIGOS[codigo]) return `${CODIGOS[codigo]} [${codigo}]`;
  if (erro2.message) return codigo ? `${erro2.message} [${codigo}]` : erro2.message;
  if (codigo) return String(codigo);
  try {
    const texto = JSON.stringify(erro2);
    return texto && texto !== "{}" ? texto : "sem resposta do CLP (tempo esgotado ou fora da rede da planta)";
  } catch {
    return String(erro2);
  }
}

// gateway/fontes/http.js
var ErroHttp = class extends Error {
  constructor(mensagem, status = 0, corpo = null) {
    super(mensagem);
    this.name = "ErroHttp";
    this.status = status;
    this.corpo = corpo;
  }
};
async function requisitar(url, { metodo = "GET", corpo, cabecalhos = {}, timeoutMs = 5e3 } = {}) {
  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), timeoutMs);
  let resposta;
  try {
    resposta = await fetch(url, {
      method: metodo,
      headers: { ...corpo !== void 0 ? { "Content-Type": "application/json" } : {}, ...cabecalhos },
      body: corpo !== void 0 ? JSON.stringify(corpo) : void 0,
      signal: controle.signal
    });
  } catch (e) {
    const motivo = e.name === "AbortError" ? `sem resposta em ${timeoutMs} ms` : (e.cause?.code === "ECONNREFUSED" ? "conex\xE3o recusada" : e.cause?.code) ?? e.message;
    throw new ErroHttp(`${metodo} ${url}: ${motivo}`);
  } finally {
    clearTimeout(limite);
  }
  const texto = await resposta.text();
  let json = null;
  try {
    json = texto ? JSON.parse(texto) : null;
  } catch {
    json = null;
  }
  if (!resposta.ok) {
    throw new ErroHttp(`${metodo} ${url}: HTTP ${resposta.status}${texto ? ` \u2014 ${texto.slice(0, 200)}` : ""}`, resposta.status, json ?? texto);
  }
  return json ?? texto;
}

// gateway/fontes/mes.js
var FonteMes = class {
  constructor(cfg) {
    this.cfg = cfg;
    this.base = cfg.url.replace(/\/$/, "");
    this.status = new StatusFonte("MES", this.base);
  }
  async chamar(caminho, opcoes = {}) {
    try {
      const r = await requisitar(`${this.base}${caminho}`, { timeoutMs: this.cfg.timeoutMs, ...opcoes });
      this.status.sucesso();
      return r;
    } catch (e) {
      if (e.status >= 400 && e.status < 500) this.status.sucesso();
      else this.status.falha(e);
      throw e;
    }
  }
  /** GET /api/productionOrders → lista bruta de pedidos do MES. */
  async listarPedidos() {
    const corpo = await this.chamar("/api/productionOrders");
    return Array.isArray(corpo?.productionOrders) ? corpo.productionOrders : Array.isArray(corpo) ? corpo : [];
  }
  /**
   * Cria o pedido com POST /api/productionOrders/addproductionorderbycode
   * (usa o código do produto, BLOCO1/2/3, em vez do id interno do MES).
   */
  async criarPedido({ codigo, produto, parametros, prioridade, linha, prazo }) {
    return this.chamar("/api/productionOrders/addproductionorderbycode", {
      metodo: "POST",
      corpo: {
        code: codigo,
        trackingCode: codigo,
        productCode: produto,
        priority: prioridade,
        productionLineId: linha,
        dueDate: prazo,
        parameters: parametros
      }
    });
  }
  /** GET /api/productionOrders/{code}/orderstate → em qual estação o pedido está. */
  async estadoPedido(codigo) {
    return this.chamar(`/api/productionOrders/${encodeURIComponent(codigo)}/orderstate`);
  }
};

// gateway/fontes/gestor.js
var STORAGE_ESTOQUE = 1;
var FonteGestor = class {
  constructor(cfg) {
    this.cfg = cfg;
    this.base = cfg.url.replace(/\/$/, "");
    this.status = new StatusFonte("Gestor", this.base);
    this.auth = `Basic ${Buffer.from(`${cfg.usuario}:${cfg.senha}`).toString("base64")}`;
  }
  async chamar(caminho, opcoes = {}) {
    try {
      const r = await requisitar(`${this.base}${caminho}`, {
        timeoutMs: this.cfg.timeoutMs,
        cabecalhos: { Authorization: this.auth },
        ...opcoes
      });
      this.status.sucesso();
      return r;
    } catch (e) {
      if (e.status === 401) this.status.falha(new Error("usu\xE1rio ou senha recusados (401)"));
      else if (e.status >= 400 && e.status < 500) this.status.sucesso();
      else this.status.falha(e);
      throw e;
    }
  }
  /** Blocos do magazine do Estoque (storageId 1). */
  async listarBlocos() {
    const lista = await this.chamar("/api/blocks");
    return (Array.isArray(lista) ? lista : []).filter((b) => Number(b.storageId ?? b.StorageId) === STORAGE_ESTOQUE);
  }
  async adicionar(posicao, cor) {
    return this.chamar("/api/blocks", { metodo: "POST", corpo: { position: posicao, color: cor, StorageId: STORAGE_ESTOQUE } });
  }
  async remover(posicao) {
    return this.chamar("/api/blocks", { metodo: "DELETE", corpo: { position: posicao, StorageId: STORAGE_ESTOQUE } });
  }
  /** Marca o bloco como reservado para uma OP, como a Loja faz. */
  async reservar(bloco, numeroOP) {
    return this.chamar("/api/blocks", { metodo: "PUT", corpo: { ...bloco, productionOrder: numeroOP } });
  }
};

// gateway/dominio/estacao.js
var import_node_events = require("node:events");

// compartilhado/contrato.js
var TOTAL_POSICOES = 28;
var COMPONENT_ID_ESTOQUE = 1;
var ESTACOES = {
  1: "Estoque",
  2: "Processo",
  3: "Montagem",
  4: "Expedi\xE7\xE3o"
};
var CORES_BLOCO = {
  1: { nome: "Preto", hex: "#18181b", escura: true },
  2: { nome: "Vermelho", hex: "#dc2626" }
};
var CORES_LAMINA = {
  1: { nome: "Vermelho", hex: "#dc2626" },
  2: { nome: "Azul", hex: "#2563eb" },
  3: { nome: "Amarelo", hex: "#facc15" },
  4: { nome: "Verde", hex: "#16a34a" },
  5: { nome: "Preto", hex: "#111827" },
  6: { nome: "Branco", hex: "#f8fafc" }
};
var PADROES_LAMINA = {
  1: "Casa",
  2: "Barco",
  3: "Estrela"
};
function magazineVazio() {
  return Array.from({ length: TOTAL_POSICOES }, (_, i) => ({ posicao: i + 1, cor: 0, reservadoPara: null }));
}
function estadoVazio() {
  return {
    estacao: "estoque",
    componentId: COMPONENT_ID_ESTOQUE,
    timestamp: null,
    origem: "medido",
    conexao: { clp: false, gestor: false, mes: false },
    status: {
      ocupado: false,
      aguardando: false,
      manual: false,
      emergencia: false,
      emergenciaAtivada: false,
      comutadorAutomatico: false,
      condicaoIniciar: false
    },
    eixos: { homeVertical: false, homeGiro: false, servoVertical: false, servoGiro: false },
    ordem: { numeroOP: 0, startOP: false, finishOP: false, cancelOP: false },
    guardar: {
      pedirPosicao: false,
      posicaoEstoque: 0,
      adicionarEstoque: false,
      removerEstoque: false,
      retornoEstoqueCheio: false,
      corGuardarEstoque: 0
    },
    pedidoNoClp: { numeroPedido: 0, andares: 0, iniciarPedido: false, posicoes: [0, 0, 0], cores: [0, 0, 0] },
    magazine: { fonte: null, atualizadoEm: null, posicoes: magazineVazio() }
  };
}
function pedidoDoMES(op) {
  const params = (op?.parameters ?? []).map((p) => Number(p?.value) || 0);
  const n = Number(String(op?.productCode ?? "").replace(/\D/g, "")) || 1;
  const laminas = 2 * n;
  const padroes = 5 * n;
  const andares = [];
  for (let a = 0; a < n; a++) {
    andares.push({
      andar: a + 1,
      posicaoEstoque: params[a] ?? 0,
      corBloco: params[n + a] ?? 0,
      laminas: [0, 1, 2].map((l) => params[laminas + 3 * a + l] ?? 0),
      padroes: [0, 1, 2].map((l) => params[padroes + 3 * a + l] ?? 0)
    });
  }
  const codigo = op?.code ?? "";
  return {
    id: op?.id ?? null,
    codigo,
    numero: numeroDoCodigo(codigo),
    produto: op?.productCode ?? "",
    status: Number(op?.productionOrderStatusId) || 0,
    andares,
    posicaoExpedicao: params[8 * n + 1] ?? 0,
    inicio: op?.startTime ?? null,
    fim: op?.finishTime ?? null
  };
}
function montarParametrosPedido(andares, posicaoExpedicao = 0) {
  const n = andares.length;
  const params = [];
  andares.forEach((a, i) => params.push({ key: `Posicao estoque ${i + 1}`, value: String(a.posicaoEstoque) }));
  andares.forEach((a, i) => params.push({ key: `Cor bloco ${i + 1}`, value: String(a.corBloco) }));
  andares.forEach((a, i) => a.laminas.forEach((l, j) => params.push({ key: `Lamina ${3 * i + j + 1}`, value: String(l) })));
  andares.forEach(
    (a, i) => a.padroes.forEach((p, j) => params.push({ key: `Padrao Lamina ${3 * i + j + 1}`, value: String(p) }))
  );
  params.push({ key: "Andares", value: String(n) });
  params.push({ key: "Posicao expedicao", value: String(posicaoExpedicao) });
  return params;
}
function numeroDoCodigo(codigo) {
  const m = /^OP(\d+)$/i.exec(String(codigo ?? "").trim());
  return m ? Number(m[1]) : 0;
}
function validarEntradaPedido(entrada) {
  const erros = [];
  const andares = entrada?.andares;
  if (!Array.isArray(andares) || andares.length < 1 || andares.length > 3) {
    erros.push("O pedido precisa ter de 1 a 3 andares.");
    return erros;
  }
  andares.forEach((a, i) => {
    const nome = `Andar ${i + 1}`;
    if (!CORES_BLOCO[a?.corBloco]) erros.push(`${nome}: escolha a cor do bloco (preto ou vermelho).`);
    for (const campo of ["laminas", "padroes"]) {
      if (!Array.isArray(a?.[campo]) || a[campo].length !== 3) erros.push(`${nome}: informe as 3 ${campo === "laminas" ? "l\xE2minas" : "padr\xF5es"}.`);
    }
    (a?.laminas ?? []).forEach((l, j) => {
      if (l !== 0 && !CORES_LAMINA[l]) erros.push(`${nome}, l\xE2mina ${j + 1}: cor inv\xE1lida.`);
    });
    (a?.padroes ?? []).forEach((p, j) => {
      if (p !== 0 && !PADROES_LAMINA[p]) erros.push(`${nome}, l\xE2mina ${j + 1}: padr\xE3o inv\xE1lido.`);
      if (p !== 0 && !a.laminas?.[j]) erros.push(`${nome}, l\xE2mina ${j + 1}: padr\xE3o sem l\xE2mina.`);
    });
  });
  return erros;
}

// gateway/dominio/eventos.js
var subiu = (a, b, campo) => !a?.[campo] && !!b?.[campo];
var desceu = (a, b, campo) => !!a?.[campo] && !b?.[campo];
function detectarEventos(anterior, atual) {
  if (!anterior) return [];
  const op = Number(atual.numeroOP) || 0;
  const eventos = [];
  if (subiu(anterior, atual, "startOP")) eventos.push({ evento: "OP_INICIADA", numeroOP: op });
  if (subiu(anterior, atual, "finishOP")) eventos.push({ evento: "OP_FINALIZADA", numeroOP: op });
  if (subiu(anterior, atual, "cancelOP")) eventos.push({ evento: "OP_CANCELADA", numeroOP: op });
  if (subiu(anterior, atual, "removerEstoque"))
    eventos.push({ evento: "BLOCO_REMOVIDO", numeroOP: op, posicao: Number(atual.posicaoEstoque) || 0 });
  if (subiu(anterior, atual, "adicionarEstoque"))
    eventos.push({
      evento: "BLOCO_ADICIONADO",
      posicao: Number(atual.posicaoEstoque) || 0,
      cor: Number(atual.corGuardarEstoque) || 0
    });
  if (subiu(anterior, atual, "pedirPosicao"))
    eventos.push({ evento: "POSICAO_SOLICITADA", cor: Number(atual.corGuardarEstoque) || 0 });
  if (subiu(anterior, atual, "retornoEstoqueCheio")) eventos.push({ evento: "ESTOQUE_CHEIO" });
  if (subiu(anterior, atual, "emergenciaAtivada")) eventos.push({ evento: "EMERGENCIA_ATIVADA" });
  if (desceu(anterior, atual, "emergenciaAtivada")) eventos.push({ evento: "EMERGENCIA_LIBERADA" });
  return eventos;
}

// gateway/dominio/magazine.js
var import_node_fs2 = __toESM(require("node:fs"), 1);
var import_node_path2 = __toESM(require("node:path"), 1);
var Magazine = class {
  constructor(pastaDados) {
    this.arquivo = import_node_path2.default.join(pastaDados, "inventario-manual.json");
    this.manual = this.carregarManual();
    this.gestor = null;
    this.gestorOnline = false;
  }
  carregarManual() {
    try {
      const dados = JSON.parse(import_node_fs2.default.readFileSync(this.arquivo, "utf8"));
      if (Array.isArray(dados?.posicoes) && dados.posicoes.length === TOTAL_POSICOES) {
        log.info("Magazine", `confer\xEAncia manual carregada (${dados.atualizadoEm})`);
        return dados;
      }
    } catch {
    }
    return null;
  }
  salvarManual() {
    import_node_fs2.default.mkdirSync(import_node_path2.default.dirname(this.arquivo), { recursive: true });
    import_node_fs2.default.writeFileSync(this.arquivo, JSON.stringify(this.manual, null, 2));
  }
  /** Recebe a lista do Gestor ({ id, position, color, storageId, productionOrder }). */
  atualizarDoGestor(blocos) {
    const posicoes = magazineVazio();
    for (const b of blocos) {
      const p = Number(b.position ?? b.Position);
      if (p >= 1 && p <= TOTAL_POSICOES) {
        posicoes[p - 1].cor = Number(b.color ?? b.Color) || 0;
        const op = b.productionOrder ?? b.ProductionOrder;
        posicoes[p - 1].reservadoNoGestor = op ? `OP${op}` : null;
      }
    }
    this.gestor = { posicoes, atualizadoEm: (/* @__PURE__ */ new Date()).toISOString(), blocos };
    this.gestorOnline = true;
  }
  gestorCaiu() {
    this.gestorOnline = false;
  }
  /** Fonte em uso agora: 'gestor', 'manual' ou null. */
  fonte() {
    if (this.gestorOnline && this.gestor) return "gestor";
    if (this.manual) return "manual";
    return null;
  }
  /**
   * Magazine atual no formato do contrato, já com as reservas dos pedidos do MES.
   * @param {Map<number,string>} reservas posição → código da OP que vai usar o bloco
   */
  atual(reservas = /* @__PURE__ */ new Map()) {
    const fonte = this.fonte();
    const base = fonte === "gestor" ? this.gestor : fonte === "manual" ? this.manual : null;
    const posicoes = (base?.posicoes ?? magazineVazio()).map((p) => ({
      posicao: p.posicao,
      cor: p.cor,
      reservadoPara: p.cor > 0 && (reservas.get(p.posicao) ?? p.reservadoNoGestor) || null
    }));
    return { fonte, atualizadoEm: base?.atualizadoEm ?? null, posicoes };
  }
  /** Salva uma conferência manual completa (28 posições). */
  salvarConferencia(lista) {
    const posicoes = magazineVazio();
    for (const item of lista) {
      const p = Number(item.posicao);
      const cor = Number(item.cor) || 0;
      if (!(p >= 1 && p <= TOTAL_POSICOES)) throw new Error(`Posi\xE7\xE3o inv\xE1lida: ${item.posicao}`);
      if (cor !== 0 && !CORES_BLOCO[cor]) throw new Error(`Cor inv\xE1lida na posi\xE7\xE3o ${p}: ${item.cor}`);
      posicoes[p - 1].cor = cor;
    }
    this.manual = { posicoes, atualizadoEm: (/* @__PURE__ */ new Date()).toISOString() };
    this.salvarManual();
    return this.manual;
  }
  /** Eventos do CLP mantêm a conferência manual em dia. */
  aoRemoverBloco(posicao) {
    if (!this.manual || !(posicao >= 1 && posicao <= TOTAL_POSICOES)) return;
    this.manual.posicoes[posicao - 1].cor = 0;
    this.manual.atualizadoEm = (/* @__PURE__ */ new Date()).toISOString();
    this.salvarManual();
  }
  aoAdicionarBloco(posicao, cor) {
    if (!this.manual || !(posicao >= 1 && posicao <= TOTAL_POSICOES)) return;
    this.manual.posicoes[posicao - 1].cor = Number(cor) || 0;
    this.manual.atualizadoEm = (/* @__PURE__ */ new Date()).toISOString();
    this.salvarManual();
  }
};
function diferencaGestor(atualGestor, conferido) {
  const remover = [];
  const adicionar = [];
  for (let i = 0; i < TOTAL_POSICOES; i++) {
    const antes = atualGestor[i]?.cor ?? 0;
    const depois = conferido[i]?.cor ?? 0;
    if (antes === depois) continue;
    if (antes !== 0) remover.push(i + 1);
    if (depois !== 0) adicionar.push({ posicao: i + 1, cor: depois });
  }
  return { remover, adicionar };
}

// gateway/dominio/pedidos.js
var ErroPedido = class extends Error {
  constructor(codigo, mensagem, status = 409) {
    super(mensagem);
    this.codigo = codigo;
    this.status = status;
  }
};
function reservasDosPedidos(pedidosSimplificados) {
  const mapa = /* @__PURE__ */ new Map();
  for (const p of pedidosSimplificados) {
    if (p.status !== 1 && p.status !== 2) continue;
    for (const a of p.andares) if (a.posicaoEstoque) mapa.set(a.posicaoEstoque, p.codigo);
  }
  return mapa;
}
function proximoCodigo(pedidosMES) {
  const maior = pedidosMES.reduce((m, p) => Math.max(m, numeroDoCodigo(p.code)), 0);
  return `OP${maior + 1}`;
}
function escolherPosicoes(andares, posicoes) {
  const usadas = /* @__PURE__ */ new Set();
  return andares.map((andar, i) => {
    const livre = posicoes.find((p) => p.cor === andar.corBloco && !p.reservadoPara && !usadas.has(p.posicao));
    if (!livre) {
      const nome = CORES_BLOCO[andar.corBloco]?.nome ?? `cor ${andar.corBloco}`;
      throw new ErroPedido("SEM_BLOCO", `Andar ${i + 1}: n\xE3o h\xE1 bloco ${nome.toLowerCase()} livre no magazine.`);
    }
    usadas.add(livre.posicao);
    return livre.posicao;
  });
}
function montarPrevia({ entrada, magazine, pedidosMES, estado, conexao }) {
  const erros = validarEntradaPedido(entrada);
  if (erros.length) throw new ErroPedido("PEDIDO_INVALIDO", erros.join(" "), 422);
  if (!conexao.mes) throw new ErroPedido("MES_OFFLINE", "Sem conex\xE3o com o MES: n\xE3o \xE9 poss\xEDvel criar o pedido.", 503);
  if (!conexao.clp) throw new ErroPedido("CLP_OFFLINE", "Sem conex\xE3o com o CLP do Estoque: n\xE3o \xE9 poss\xEDvel acompanhar o pedido.", 503);
  if (!magazine.fonte)
    throw new ErroPedido("MAGAZINE_SEM_FONTE", 'O Gestor de Estoque est\xE1 fora do ar e o magazine ainda n\xE3o foi conferido. Use "Conferir magazine" antes.', 409);
  if (estado.status.emergenciaAtivada || estado.status.emergencia)
    throw new ErroPedido("EMERGENCIA", "A esta\xE7\xE3o est\xE1 em emerg\xEAncia.", 409);
  const andares = entrada.andares.map((a) => ({
    corBloco: Number(a.corBloco),
    laminas: a.laminas.map(Number),
    padroes: a.padroes.map(Number)
  }));
  const posicoes = escolherPosicoes(andares, magazine.posicoes);
  andares.forEach((a, i) => a.posicaoEstoque = posicoes[i]);
  const codigo = proximoCodigo(pedidosMES);
  const fila = pedidosMES.map(pedidoDoMES).filter((p) => p.status === 1);
  const avisos = [];
  if (fila.length)
    avisos.push(
      `H\xE1 ${fila.length} pedido(s) pendente(s) no MES antes deste (${fila.map((p) => p.codigo).join(", ")}). O Node-RED executa o mais antigo primeiro.`
    );
  if (!estado.status.comutadorAutomatico || estado.status.manual)
    avisos.push("A esta\xE7\xE3o est\xE1 em modo manual: o pedido s\xF3 come\xE7a quando a chave voltar para autom\xE1tico.");
  if (estado.status.ocupado) avisos.push("A esta\xE7\xE3o est\xE1 ocupada: o pedido come\xE7a quando ela terminar.");
  if (magazine.fonte === "manual")
    avisos.push("O magazine vem da confer\xEAncia manual (Gestor fora do ar). O Gestor n\xE3o ser\xE1 atualizado depois da retirada.");
  return {
    codigo,
    numero: numeroDoCodigo(codigo),
    produto: `BLOCO${andares.length}`,
    andares: andares.map((a, i) => ({ andar: i + 1, ...a })),
    posicaoExpedicao: 0,
    parametros: montarParametrosPedido(andares, 0),
    fonteMagazine: magazine.fonte,
    avisos
  };
}

// gateway/dominio/estacao.js
var MAX_ACOMPANHADOS = 10;
var MAX_EVENTOS = 50;
var Estacao = class extends import_node_events.EventEmitter {
  constructor({ config, clp, mes, gestor }) {
    super();
    this.config = config;
    this.clp = clp;
    this.mes = mes;
    this.gestor = gestor;
    this.magazine = new Magazine(config.pastaDados);
    this.leituraAnterior = null;
    this.estadoClp = null;
    this.pedidosMES = [];
    this.acompanhamento = /* @__PURE__ */ new Map();
    this.eventos = [];
    this.timers = [];
    this.ultimoEnvio = "";
    this.iniciadoEm = (/* @__PURE__ */ new Date()).toISOString();
    for (const fonte of [clp, mes, gestor]) {
      fonte.status.aoMudar((s) => {
        this.registrarEvento({ evento: s.conectado ? "FONTE_CONECTADA" : "FONTE_DESCONECTADA", fonte: s.nome, detalhe: s.mensagemErro });
        if (fonte === gestor && !s.conectado) this.magazine.gestorCaiu();
        this.emit("diagnostico", this.diagnostico());
        this.publicarEstado(true);
      });
    }
    clp.aoLer((valores) => this.aoLerClp(valores));
  }
  // ------------------------------------------------------------------ ciclo de vida
  iniciar() {
    this.clp.iniciar();
    const repetir = (fn, ms) => {
      fn();
      this.timers.push(setInterval(fn, ms));
    };
    repetir(() => this.atualizarMes(), this.config.mes.intervaloMs);
    repetir(() => this.atualizarGestor(), this.config.gestor.intervaloMs);
    repetir(() => this.atualizarAcompanhamento(), this.config.mes.intervaloMs);
    this.timers.push(
      setInterval(() => {
        this.publicarEstado(true);
        this.emit("diagnostico", this.diagnostico());
      }, 2e3)
    );
  }
  parar() {
    this.clp.parar();
    this.timers.forEach(clearInterval);
    this.timers = [];
  }
  // ------------------------------------------------------------------ leituras
  aoLerClp(valores) {
    for (const ev of detectarEventos(this.leituraAnterior, valores)) this.tratarEventoClp(ev);
    this.leituraAnterior = valores;
    this.estadoClp = leituraParaEstado(valores);
    this.marcarPedidoCarregado();
    this.publicarEstado();
  }
  tratarEventoClp(ev) {
    if (ev.evento === "BLOCO_REMOVIDO") this.magazine.aoRemoverBloco(ev.posicao);
    if (ev.evento === "BLOCO_ADICIONADO") this.magazine.aoAdicionarBloco(ev.posicao, ev.cor);
    const codigo = ev.numeroOP ? `OP${ev.numeroOP}` : null;
    if (codigo && ["OP_INICIADA", "OP_FINALIZADA", "OP_CANCELADA", "BLOCO_REMOVIDO"].includes(ev.evento)) {
      const ac = this.garantirAcompanhamento(codigo);
      if (ac) {
        if (ev.evento === "OP_INICIADA") ac.etapas.iniciadoNoEstoque = ac.etapas.iniciadoNoEstoque ?? agora();
        if (ev.evento === "OP_FINALIZADA") ac.etapas.finalizadoNoEstoque = ac.etapas.finalizadoNoEstoque ?? agora();
        if (ev.evento === "OP_CANCELADA") ac.etapas.cancelado = agora();
        if (ev.evento === "BLOCO_REMOVIDO" && !ac.etapas.blocosRetirados.includes(ev.posicao)) {
          ac.etapas.blocosRetirados.push(ev.posicao);
          ac.etapas.ultimoBlocoRetirado = agora();
          ac.etapas.iniciadoNoEstoque = ac.etapas.iniciadoNoEstoque ?? agora();
          ac.etapas.carregadoNoClp = ac.etapas.carregadoNoClp ?? ac.etapas.iniciadoNoEstoque;
        }
        this.publicarAcompanhamento(ac);
      }
    }
    this.registrarEvento(ev);
  }
  async atualizarMes() {
    try {
      this.pedidosMES = await this.mes.listarPedidos();
      this.publicarEstado();
      this.emit("fila", this.fila());
    } catch {
    }
  }
  async atualizarGestor() {
    try {
      const blocos = await this.gestor.listarBlocos();
      this.magazine.atualizarDoGestor(blocos);
      this.publicarEstado();
    } catch {
      this.magazine.gestorCaiu();
    }
  }
  // ------------------------------------------------------------------ estado
  conexao() {
    return { clp: this.clp.status.conectado, mes: this.mes.status.conectado, gestor: this.gestor.status.conectado };
  }
  pedidosSimplificados() {
    return this.pedidosMES.map(pedidoDoMES);
  }
  magazineAtual() {
    return this.magazine.atual(reservasDosPedidos(this.pedidosSimplificados()));
  }
  estado() {
    const base = estadoVazio();
    const conexao = this.conexao();
    const doClp = conexao.clp && this.estadoClp ? this.estadoClp : {};
    return {
      ...base,
      ...doClp,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      origem: "medido",
      conexao,
      magazine: this.magazineAtual()
    };
  }
  publicarEstado(forcar = false) {
    const estado = this.estado();
    const chave = JSON.stringify({ ...estado, timestamp: null });
    if (!forcar && chave === this.ultimoEnvio) return;
    this.ultimoEnvio = chave;
    this.emit("estado", estado);
  }
  registrarEvento(ev) {
    const completo = { timestamp: agora(), ...ev };
    this.eventos.unshift(completo);
    this.eventos.length = Math.min(this.eventos.length, MAX_EVENTOS);
    this.emit("evento", completo);
  }
  /** Pedidos pendentes (1) e em produção (2) do MES, mais antigos primeiro (ordem do Node-RED). */
  fila() {
    return this.pedidosSimplificados().filter((p) => p.status === 1 || p.status === 2).sort((a, b) => (a.id ?? 0) - (b.id ?? 0));
  }
  // ------------------------------------------------------------------ magazine
  async conferirMagazine(lista) {
    if (!Array.isArray(lista)) throw new ErroPedido("MAGAZINE_INVALIDO", "Envie a lista das 28 posi\xE7\xF5es.", 422);
    if (this.estadoClp?.status.ocupado)
      throw new ErroPedido("ESTACAO_OCUPADA", "A esta\xE7\xE3o est\xE1 executando um pedido. Confira o magazine quando ela parar.", 409);
    const conferido = this.magazine.salvarConferencia(lista);
    const resultado = { fonte: "manual", aplicadas: 0, falhas: [] };
    if (this.magazine.fonte() === "gestor") {
      resultado.fonte = "gestor";
      const { remover, adicionar } = diferencaGestor(this.magazine.gestor.posicoes, conferido.posicoes);
      for (const posicao of remover) {
        try {
          await this.gestor.remover(posicao);
          resultado.aplicadas++;
        } catch (e) {
          resultado.falhas.push(`remover posi\xE7\xE3o ${posicao}: ${e.message}`);
        }
      }
      for (const { posicao, cor } of adicionar) {
        try {
          await this.gestor.adicionar(posicao, cor);
          resultado.aplicadas++;
        } catch (e) {
          resultado.falhas.push(`registrar posi\xE7\xE3o ${posicao}: ${e.message}`);
        }
      }
      await this.atualizarGestor();
    }
    this.registrarEvento({
      evento: "MAGAZINE_CONFERIDO",
      detalhe: resultado.fonte === "gestor" ? `${resultado.aplicadas} altera\xE7\xE3o(\xF5es) no Gestor` : "confer\xEAncia manual salva"
    });
    this.emit("diagnostico", this.diagnostico());
    log.info("Magazine", `conferido (${resultado.fonte})${resultado.falhas.length ? ` com ${resultado.falhas.length} falha(s)` : ""}`);
    this.publicarEstado(true);
    return { ...resultado, magazine: this.magazineAtual() };
  }
  // ------------------------------------------------------------------ pedidos
  previa(entrada) {
    if (!this.config.pedidos.habilitado)
      throw new ErroPedido("PEDIDOS_DESLIGADOS", "A cria\xE7\xE3o de pedidos est\xE1 desligada no config.json.", 403);
    return montarPrevia({
      entrada,
      magazine: this.magazineAtual(),
      pedidosMES: this.pedidosMES,
      estado: this.estado(),
      conexao: this.conexao()
    });
  }
  async criarPedido(entrada, confirmacao) {
    await this.atualizarMes();
    const previa = this.previa(entrada);
    const mesmas = confirmacao?.codigo === previa.codigo && JSON.stringify(confirmacao?.posicoes ?? []) === JSON.stringify(previa.andares.map((a) => a.posicaoEstoque));
    if (!mesmas) {
      const erro2 = new ErroPedido("PREVIA_DESATUALIZADA", "O magazine ou a fila mudou desde a pr\xE9via. Confira a nova pr\xE9via e confirme de novo.", 409);
      erro2.previa = previa;
      throw erro2;
    }
    if (confirmacao?.conferido !== true)
      throw new ErroPedido("SEM_CONFIRMACAO", "Confirme que conferiu as posi\xE7\xF5es no magazine f\xEDsico.", 409);
    const prazo = new Date(Date.now() + this.config.pedidos.prazoHoras * 36e5).toISOString();
    try {
      await this.mes.criarPedido({
        codigo: previa.codigo,
        produto: previa.produto,
        parametros: previa.parametros,
        prioridade: this.config.pedidos.prioridade,
        linha: this.config.pedidos.productionLineId,
        prazo
      });
    } catch (e) {
      throw new ErroPedido("MES_RECUSOU", `O MES n\xE3o aceitou o pedido: ${e.message}`, 502);
    }
    log.ok("Pedido", `${previa.codigo} criado no MES (posi\xE7\xF5es ${previa.andares.map((a) => a.posicaoEstoque).join(", ")})`);
    if (this.magazine.fonte() === "gestor") {
      for (const a of previa.andares) {
        const bloco = this.magazine.gestor.blocos.find((b) => Number(b.position ?? b.Position) === a.posicaoEstoque);
        if (bloco) await this.gestor.reservar(bloco, previa.numero).catch((e) => log.aviso("Gestor", `n\xE3o reservou a posi\xE7\xE3o ${a.posicaoEstoque}: ${e.message}`));
      }
    }
    const ac = this.novoAcompanhamento(previa.codigo, previa.andares, true);
    this.registrarEvento({ evento: "PEDIDO_CRIADO", numeroOP: previa.numero, detalhe: previa.andares.map((a) => `pos. ${a.posicaoEstoque}`).join(", ") });
    await this.atualizarMes();
    this.publicarAcompanhamento(ac);
    return { ...previa, acompanhamento: ac };
  }
  // ------------------------------------------------------------------ acompanhamento
  novoAcompanhamento(codigo, andares, criadoPelaTela) {
    const ac = {
      codigo,
      numero: numeroDoCodigo(codigo),
      criadoPelaTela,
      criadoEm: agora(),
      andares,
      etapas: {
        criadoNoMes: criadoPelaTela ? agora() : null,
        carregadoNoClp: null,
        iniciadoNoEstoque: null,
        blocosRetirados: [],
        ultimoBlocoRetirado: null,
        // hora em que saiu o último bloco do pedido
        finalizadoNoEstoque: null,
        cancelado: null,
        concluido: null
      },
      mes: null,
      // último orderstate do MES
      estacaoAtual: null,
      atualizadoEm: agora()
    };
    this.acompanhamento.set(codigo, ac);
    while (this.acompanhamento.size > MAX_ACOMPANHADOS) this.acompanhamento.delete(this.acompanhamento.keys().next().value);
    return ac;
  }
  /** Pedidos que a estação começa a executar entram no acompanhamento mesmo se vieram da Loja. */
  garantirAcompanhamento(codigo) {
    if (this.acompanhamento.has(codigo)) return this.acompanhamento.get(codigo);
    const doMes = this.pedidosSimplificados().find((p) => p.codigo === codigo);
    return this.novoAcompanhamento(codigo, doMes?.andares ?? [], false);
  }
  marcarPedidoCarregado() {
    const p = this.estadoClp?.pedidoNoClp;
    if (!p?.numeroPedido) return;
    const ac = this.acompanhamento.get(`OP${p.numeroPedido}`);
    if (ac && !ac.etapas.carregadoNoClp && (p.iniciarPedido || this.estadoClp.ordem.numeroOP === p.numeroPedido)) {
      ac.etapas.carregadoNoClp = agora();
      this.publicarAcompanhamento(ac);
    }
  }
  async atualizarAcompanhamento() {
    for (const ac of this.acompanhamento.values()) {
      if (ac.etapas.concluido || ac.etapas.cancelado) continue;
      const doMes = this.pedidosSimplificados().find((p) => p.codigo === ac.codigo);
      if (doMes?.status === 3) ac.etapas.concluido = doMes.fim ?? agora();
      try {
        const estado = await this.mes.estadoPedido(ac.codigo);
        ac.mes = estado;
        const detalhe = (estado?.componentDetails ?? []).find((c) => c.currentProcessId) ?? null;
        ac.estacaoAtual = detalhe ? detalhe.componetLabel || ESTACOES[detalhe.componentId] || `Componente ${detalhe.componentId}` : null;
        if (detalhe && detalhe.componentId !== COMPONENT_ID_ESTOQUE) {
          ac.etapas.carregadoNoClp = ac.etapas.carregadoNoClp ?? agora();
          ac.etapas.iniciadoNoEstoque = ac.etapas.iniciadoNoEstoque ?? agora();
          ac.etapas.finalizadoNoEstoque = ac.etapas.finalizadoNoEstoque ?? agora();
        }
        if (estado?.finishTime) ac.etapas.concluido = ac.etapas.concluido ?? estado.finishTime;
      } catch {
      }
      this.publicarAcompanhamento(ac);
    }
  }
  publicarAcompanhamento(ac) {
    ac.atualizadoEm = agora();
    this.emit("pedido", ac);
  }
  listaAcompanhamento() {
    return [...this.acompanhamento.values()].reverse();
  }
  // ------------------------------------------------------------------ diagnóstico
  diagnostico() {
    return {
      iniciadoEm: this.iniciadoEm,
      pedidosHabilitados: this.config.pedidos.habilitado,
      fonteMagazine: this.magazine.fonte(),
      arquivoConferencia: this.magazine.arquivo,
      fontes: [this.clp.status.resumo(), this.mes.status.resumo(), this.gestor.status.resumo()]
    };
  }
};
function agora() {
  return (/* @__PURE__ */ new Date()).toISOString();
}

// gateway/servidor.js
var import_node_http = __toESM(require("node:http"), 1);
var import_node_fs3 = __toESM(require("node:fs"), 1);
var import_node_path3 = __toESM(require("node:path"), 1);

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// gateway/servidor.js
var TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};
var CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-api-key",
  // Permite que uma página publicada (ex.: Vercel, https) chame o gateway em localhost (Chrome)
  "Access-Control-Allow-Private-Network": "true"
};
function responder(res, status, corpo) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...CORS });
  res.end(corpo === void 0 ? "" : JSON.stringify(corpo));
}
function erro(res, e) {
  const status = e.status && e.status >= 400 && e.status < 600 ? e.status : 500;
  if (status >= 500) log.erro("API", e.message);
  responder(res, status, { erro: e.codigo ?? "ERRO_INTERNO", mensagem: e.message, ...e.previa ? { previa: e.previa } : {} });
}
function lerCorpo(req) {
  return new Promise((ok, falhou) => {
    let dados = "";
    req.on("data", (c) => {
      dados += c;
      if (dados.length > 1e6) req.destroy();
    });
    req.on("end", () => {
      try {
        ok(dados ? JSON.parse(dados) : {});
      } catch {
        const e = new Error("O corpo n\xE3o \xE9 um JSON v\xE1lido.");
        e.status = 400;
        e.codigo = "JSON_INVALIDO";
        falhou(e);
      }
    });
  });
}
function servirArquivo(pasta, url, res) {
  if (!pasta) return false;
  let relativo = decodeURIComponent(url.pathname);
  if (relativo === "/" || !import_node_path3.default.extname(relativo)) relativo = "/index.html";
  const arquivo = import_node_path3.default.normalize(import_node_path3.default.join(pasta, relativo));
  if (!arquivo.startsWith(import_node_path3.default.normalize(pasta)) || !import_node_fs3.default.existsSync(arquivo)) return false;
  res.writeHead(200, { "Content-Type": TIPOS[import_node_path3.default.extname(arquivo)] ?? "application/octet-stream", ...CORS });
  import_node_fs3.default.createReadStream(arquivo).pipe(res);
  return true;
}
function criarServidor({ estacao, pastaPagina }) {
  const rotas = async (req, res, url) => {
    const r = `${req.method} ${url.pathname}`;
    if (r === "GET /api/estoque/estado") return responder(res, 200, estacao.estado());
    if (r === "GET /api/estoque/magazine") return responder(res, 200, estacao.magazineAtual());
    if (r === "PUT /api/estoque/magazine") {
      const corpo = await lerCorpo(req);
      return responder(res, 200, await estacao.conferirMagazine(corpo.posicoes));
    }
    if (r === "GET /api/estoque/eventos") return responder(res, 200, estacao.eventos);
    if (r === "GET /api/pedidos") return responder(res, 200, estacao.fila());
    if (r === "POST /api/pedidos/previa") return responder(res, 200, estacao.previa(await lerCorpo(req)));
    if (r === "POST /api/pedidos") {
      const corpo = await lerCorpo(req);
      return responder(res, 201, await estacao.criarPedido(corpo, corpo.confirmacao));
    }
    if (r === "GET /api/pedidos/acompanhamento") return responder(res, 200, estacao.listaAcompanhamento());
    if (r === "GET /api/diagnostico") return responder(res, 200, estacao.diagnostico());
    return null;
  };
  const servidor = import_node_http.default.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);
    if (req.method === "OPTIONS") return responder(res, 204);
    try {
      if (url.pathname.startsWith("/api/")) {
        const tratado = await rotas(req, res, url);
        if (tratado === null) responder(res, 404, { erro: "ROTA_INEXISTENTE", mensagem: `${req.method} ${url.pathname} n\xE3o existe.` });
        return;
      }
      if (req.method === "GET" && servirArquivo(pastaPagina, url, res)) return;
      responder(res, 404, { erro: "NAO_ENCONTRADO", mensagem: "P\xE1gina n\xE3o encontrada. A tela n\xE3o est\xE1 inclu\xEDda nesta vers\xE3o do gateway." });
    } catch (e) {
      erro(res, e);
    }
  });
  const wss = new import_websocket_server.default({ noServer: true });
  servidor.on("upgrade", (req, socket, head) => {
    const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);
    if (url.pathname !== "/ws") return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws));
  });
  const enviarTodos = (tipo, dados) => {
    const msg = JSON.stringify({ tipo, dados });
    for (const ws of wss.clients) if (ws.readyState === import_websocket.default.OPEN) ws.send(msg);
  };
  estacao.on("estado", (d) => enviarTodos("estoque.estado", d));
  estacao.on("evento", (d) => enviarTodos("estoque.evento", d));
  estacao.on("fila", (d) => enviarTodos("pedidos.fila", d));
  estacao.on("pedido", (d) => enviarTodos("pedido.atualizado", d));
  estacao.on("diagnostico", (d) => enviarTodos("diagnostico", d));
  wss.on("connection", (ws) => {
    const enviar = (tipo, dados) => ws.send(JSON.stringify({ tipo, dados }));
    enviar("estoque.estado", estacao.estado());
    enviar("diagnostico", estacao.diagnostico());
    enviar("pedidos.fila", estacao.fila());
    enviar("estoque.eventos", estacao.eventos);
    for (const ac of estacao.listaAcompanhamento()) enviar("pedido.atualizado", ac);
  });
  return servidor;
}

// gateway/index.js
function iniciarGateway({ pasta = process.cwd(), extra = {}, substitutos = {} } = {}) {
  const config = carregarConfig(pasta, extra);
  const clp = substitutos.clp ?? new FonteClp(config.clp);
  const mes = substitutos.mes ?? new FonteMes(config.mes);
  const gestor = substitutos.gestor ?? new FonteGestor(config.gestor);
  const estacao = new Estacao({ config, clp, mes, gestor });
  const servidor = criarServidor({ estacao, pastaPagina: config.pastaPagina });
  return new Promise((ok, falhou) => {
    servidor.once("error", falhou);
    servidor.listen(config.porta, () => {
      estacao.iniciar();
      ok({
        config,
        estacao,
        servidor,
        parar: () => {
          estacao.parar();
          return new Promise((r) => servidor.close(() => r()));
        }
      });
    });
  });
}
var PASTA_BASE = process.pkg ? import_node_path4.default.dirname(process.execPath) : process.cwd();
function pastaDaPagina() {
  const candidatos = [import_node_path4.default.resolve(PASTA_BASE, "pagina")];
  try {
    candidatos.push(import_node_path4.default.resolve(import_node_path4.default.dirname((0, import_node_url.fileURLToPath)(void 0)), "..", "dist-planta"));
  } catch {
  }
  return candidatos.find((p) => import_node_fs4.default.existsSync(import_node_path4.default.join(p, "index.html"))) ?? null;
}
var executadoDireto = (() => {
  try {
    return process.argv[1] && import_node_path4.default.resolve(process.argv[1]) === (0, import_node_url.fileURLToPath)(void 0);
  } catch {
    return true;
  }
})();
if (executadoDireto || process.env.SMART40_INICIAR === "1") {
  const pastaPagina = pastaDaPagina();
  process.on("uncaughtException", (e) => log.erro("Gateway", `erro inesperado: ${e.stack ?? e.message}`));
  process.on("unhandledRejection", (e) => log.erro("Gateway", `erro inesperado: ${e?.stack ?? e}`));
  iniciarGateway({ pasta: PASTA_BASE, extra: pastaPagina ? { pastaPagina } : {} }).then(({ config }) => {
    console.log("");
    log.ok("Gateway", `Esta\xE7\xE3o Estoque \u2014 gateway no ar`);
    log.info("Gateway", `CLP ${config.clp.ip} \xB7 MES ${config.mes.url} \xB7 Gestor ${config.gestor.url}`);
    log.info("Gateway", config.arquivoConfig ? `configura\xE7\xE3o: ${config.arquivoConfig}` : "configura\xE7\xE3o: valores padr\xE3o da planta N2");
    if (config.pastaPagina) log.ok("Gateway", `Abra no navegador: http://localhost:${config.porta}`);
    else log.info("Gateway", `API em http://localhost:${config.porta}/api \u2014 WebSocket em ws://localhost:${config.porta}/ws`);
    log.info("Gateway", "Para encerrar: Ctrl+C");
    console.log("");
  }).catch((e) => {
    if (e.code === "EADDRINUSE") log.erro("Gateway", `a porta j\xE1 est\xE1 em uso. Feche o outro gateway ou mude "porta" no config.json.`);
    else log.erro("Gateway", e.message);
    process.exitCode = 1;
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  iniciarGateway
});
