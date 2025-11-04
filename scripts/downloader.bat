@echo off
setlocal

:: Directorio donde se guardarán las imágenes
set "OUTPUT_DIR=downloaded_assets"

:: Crea el directorio si no existe
if not exist "%OUTPUT_DIR%" (
    echo Creando directorio: %OUTPUT_DIR%
    mkdir "%OUTPUT_DIR%"
)

echo.
echo ====================================================
echo == INICIANDO DESCARGA DE ACTIVOS DEL SITIO WEB    ==
echo ====================================================
echo.

:: Cambia al directorio de salida para que curl guarde los archivos allí.
pushd "%OUTPUT_DIR%"

:: Bucle para descargar cada archivo usando curl.
:: NOTA: curl.exe viene preinstalado en Windows 10/11.
FOR %%U IN (
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/452812-64849c1746f09f37b58bdc0a4880d1a4.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174853099089492662.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174835857124042086.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201331425740.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201339347055.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201336575920.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201331446261.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201336788855.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201335950951.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc4383120133403295.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201338457320.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_174733251068262da026fc43831201333016603.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_31934507529.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_3193491601.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_319346107358.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_31934219885.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_31934591025.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_319344233994.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_319346883041.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_319346049082.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_319349031286.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_347792751775.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_347794051680.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_347792394133.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_25886711589.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_258866978797.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_25886223185.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_258865135467.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_258865776309.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_258867686571.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_258861470434.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_793225830806.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_793227049912.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_793223482082.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_793227453220.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044011287198.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044012411939.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_04401922987.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044014254535.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044015718492.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044013842366.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044018657446.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_044014788678.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_5371669912.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/mobile/2611202_1_537168097589.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174854224590487802.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_36379.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_87163.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_19549.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_29262.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_34687.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174735280925839616.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_73883.gif"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174733251068262da029ad7161210530.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_05079.jpg"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115277328.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115241776.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115261034.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115236464.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115203071.png"
    "https://pages.greatpages.com.br/www.ohhoteis.com.br-canasvieiras/1751842273/imagens/desktop/2611202_1_174948144115213733.png"
    "https://hbook.hsystem.com.br//Images/Date.png"
) DO (
    echo Descargando: %%~nxU
    curl -O %%U
)

:: Regresa al directorio original
popd

echo.
echo ====================================================
echo == DESCARGA COMPLETADA!                         ==
echo ====================================================
echo.
echo Los archivos se guardaron en la carpeta: %OUTPUT_DIR%
echo.

endlocal
pause
