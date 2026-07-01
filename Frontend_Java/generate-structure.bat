@echo off
chcp 65001 >nul
setlocal

echo ===============================
echo ?? T?O C?U TRÚC FRONTEND REACT
echo ===============================

set SRC_DIR=%~dp0src

if not exist "%SRC_DIR%" (
  echo ? Không tìm th?y thu m?c src t?i %SRC_DIR%
  pause
  exit /b
)

cd /d "%SRC_DIR%"

:: ========== COMPONENTS ==========
if not exist components mkdir components
cd components
if not exist Header.jsx echo import React from "react"; > Header.jsx
if not exist Footer.jsx echo import React from "react"; > Footer.jsx
if not exist ProductCard.jsx echo import React from "react"; > ProductCard.jsx
cd ..

:: ========== LAYOUTS ==========
if not exist layouts mkdir layouts
cd layouts
if not exist MainLayout.jsx echo import React from "react"; > MainLayout.jsx
cd ..

:: ========== PAGES ==========
if not exist pages mkdir pages
cd pages

if not exist Home.jsx echo import React from "react"; > Home.jsx

if not exist products mkdir products
cd products
if not exist Products.jsx echo import React from "react"; > Products.jsx
if not exist ProductDetail.jsx echo import React from "react"; > ProductDetail.jsx
cd ..

if not exist cart mkdir cart
cd cart
if not exist Cart.jsx echo import React from "react"; > Cart.jsx
if not exist Checkout.jsx echo import React from "react"; > Checkout.jsx
cd ..

if not exist user mkdir user
cd user
if not exist Profile.jsx echo import React from "react"; > Profile.jsx
if not exist Login.jsx echo import React from "react"; > Login.jsx
if not exist Register.jsx echo import React from "react"; > Register.jsx
cd ..

cd ..
echo ===============================
echo ? ÐÃ T?O XONG TOÀN B? C?U TRÚC
echo ===============================
pause
