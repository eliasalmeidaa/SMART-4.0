@echo off
chcp 65001 >nul
title Testar conexoes com a planta
echo.
echo  Testando a rede da planta (Wi-Fi "Smart 4.0")...
echo.
echo  --- Meu endereco IP (deve comecar com 192.168.150.) ---
ipconfig | findstr /i "IPv4"
echo.
echo  --- CLP do Estoque (192.168.150.10) ---
ping -n 2 192.168.150.10
echo.
echo  --- Servidor da planta (192.168.150.200) ---
ping -n 2 192.168.150.200
echo.
echo  --- Portas: 102 = CLP, 5678 = MES, 8080 = Gestor, 1880 = Node-RED ---
powershell -NoProfile -Command "foreach($a in @(@('192.168.150.10',102),@('192.168.150.200',5678),@('192.168.150.200',8080),@('192.168.150.200',1880))){ $r = Test-NetConnection -ComputerName $a[0] -Port $a[1] -WarningAction SilentlyContinue; '{0}:{1}  ->  {2}' -f $a[0],$a[1],($(if($r.TcpTestSucceeded){'ABERTA'}else{'FECHADA / sem resposta'})) }"
echo.
echo  Tire um print desta janela se algo estiver FECHADO.
pause
