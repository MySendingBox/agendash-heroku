#!/usr/bin/env node


var express = require('express');
var basicAuth = require('basic-auth-connect');
var Agenda = require('agenda');
var Agendash = require('agendash');
require('dotenv').config();

const TITLE = process.env.TITLE || 'Agendash';
var app = express();

var agenda = new Agenda({db: {address: process.env.MONGO_URI}});

app.use(basicAuth(process.env.USER_NAME || 'admin', process.env.PASSWORD));
app.use('/', Agendash(agenda, {middleware: 'express', title: TITLE}));

const server = app.listen(process.env.PORT || 3000);
console.log(`Agendash started http://localhost:${server.address().port}/`);

module.exports = app;
