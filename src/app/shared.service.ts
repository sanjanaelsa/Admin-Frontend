import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable, BehaviorSubject } from 'rxjs';
import { Products } from './Models/products';

import * as myGlobals from 'src/app/Global/global';
import { Activitylog } from './Models/activitylog';
import { Role } from './Models/role';
import { Order } from './Models/order';
import {OrderItem} from './Models/order-item';
import { DownloadDocument } from './Models/download-document';

interface UserType {
  id: number | string | null;
  name: string | null;
  type: string | null;
  roleId: number | null;
  abilities: any | null;
  customMargin: any | null;
  generalMargin: any | null;
  
}

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  
 updateOrderStatus(orderId: string, status: string): Observable<any> {
  const params = new HttpParams()
    .set('orderId', orderId)
    .set('status', status);

  return this.httpClient.put(
    this.APIUrl + 'Orders/UpdateStatus',
    {}, // empty body because backend reads only query params
    {
      headers: this.buildAuthHeaders(),
      params: params
    }
  );
}



  public showMobileNavbar: boolean = false;

  public emailTemplates: { [key: string]: string } = {
    'onboarding': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>Hello and welcome to <strong>PLASTIX FACTORY</strong>! 🎉</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>We're thrilled to have you with us. To activate your account and get started, please verify your email address by clicking the button below.</p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>								  Verify Email								</a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>                If you didn't request this email, please ignore it.              </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>                Hallo und herzlich willkommen bei <strong>PLASTIX FACTORY</strong>! 🎉</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>Wir freuen uns sehr, Sie bei uns begrüßen zu dürfen. Um Ihr Konto zu aktivieren und loszulegen, bestätigen Sie bitte Ihre E-Mail-Adresse, indem Sie</p>								  <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>auf die Schaltfläche unten klicken.</p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>								  E-Mail bestätigen								</a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>                Wenn Sie diese E-Mail nicht angefordert haben, ignorieren Sie sie bitte.              </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'instructions': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>Welcome to <strong>PLASTIX FACTORY</strong> 🛠️<br></p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>To help you get started, we've prepared a simple guide on how to use our webshop—from browsing to placing your first order.</p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>								  View Instructions								</a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>                Need more help? Reach out to our support team anytime.              </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>                Willkommen bei <strong>PLASTIX FACTORY</strong>! 🛠️<br></p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>Um Ihnen den Einstieg zu erleichtern, haben wir eine einfache Anleitung vorbereitet – von der Produktsuche bis zur ersten Bestellung.</p>								  <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'></p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>								  Anleitung ansehen								</a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>                Brauchen Sie Hilfe? Unser Support-Team hilft Ihnen gerne weiter.              </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'register': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>						<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Thank you for registering with <strong>PLASTIX FACTORY</strong>! 👋</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Your account has been successfully created. You can now log in and begin exploring our engineering plastics.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Login Now      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      If this wasn't you, please ignore this email.    </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Vielen Dank für Ihre Registrierung bei <strong>PLASTIX FACTORY</strong>! 👋</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Ihr Konto wurde erfolgreich erstellt. Sie können sich jetzt einloggen und unsere Produkte entdecken.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Jetzt einloggen      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Wenn Sie sich nicht registriert haben, ignorieren Sie diese E-Mail bitte.    </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'otp-verification': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      To complete your action, please enter this One-Time Password (OTP): 🔐    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' style='border-radius: 6px;'>								<div style='text-align: center; margin: 30px 20px; font-size: 28px; font-weight: bold; color: #1972b8;'>      834219    </div>								</td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      This code is valid for 10 minutes. Don’t share it with anyone.    </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Um Ihre Aktion abzuschließen, geben Sie bitte diesen Einmal-Code (OTP) ein: 🔐    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' style='border-radius: 6px;'>								<div style='text-align: center; margin: 30px 20px; font-size: 28px; font-weight: bold; color: #1972b8;'>      834219    </div>								</td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Dieser Code ist 10 Minuten gültig. Geben Sie ihn nicht weiter.    </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'reset-password': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      We received a request to reset your <strong>PLASTIX FACTORY</strong> account password. 🔒</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      If this was you, click below to reset your password.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Reset Password      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Didn’t request this? Please ignore this email.    </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Wir haben eine Anfrage zum Zurücksetzen Ihres <strong>PLASTIX FACTORY</strong>-Passworts erhalten. 🔒</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Falls Sie dies angefordert haben, klicken Sie bitte unten, um Ihr Passwort zurückzusetzen.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Passwort zurücksetzen      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Wenn Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese E-Mail bitte.    </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'company-setup': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      A new corporate user has been created for you under <strong>PLASTIX FACTORY</strong>. 🏢</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Use the details below to log in and start using your company account.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>										<div style='margin: 20px 0; background-color: #f4f7fa; border-radius: 8px; padding: 20px; font-size: 14px; color: #333;'>											<p>												<strong>Username:</strong> your.email@example.com</p>											<p>												<strong>Temporary Password:</strong> tempPass123</p>											<p>												<strong>Login URL:</strong>												<a href='https://www.comco-epp.com/login' style='color: #1972b8;'>https://www.comco-epp.com/login</a>											</p>										</div>										</td>					  </tr>					</table>										</div>										<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Please change your password after login.    </p>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Ein neues Unternehmenskonto wurde für Sie bei <strong>PLASTIX FACTORY</strong> erstellt. 🏢</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Verwenden Sie die folgenden Zugangsdaten, um sich einzuloggen und Ihr Konto zu nutzen.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>												<div style='margin: 20px 0; background-color: #f4f7fa; border-radius: 8px; padding: 20px; font-size: 14px; color: #333;'>													<p>														<strong>Benutzername:</strong> your.email@example.com</p>													<p>														<strong>Temporäres Passwort:</strong> tempPass123</p>													<p>														<strong>Login-Seite:</strong>														<a href='https://www.comco-epp.com/login' style='color: #1972b8;'>https://www.comco-epp.com/login</a>													</p>												</div>												</div>												<p class='outlook-text14' style='font-size: 14px; color: #888888; text-align: center; margin-top: 40px;'>      Bitte ändern Sie Ihr Passwort nach dem ersten Login.    </p>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'order-placed': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Thank you for placing your order with <strong>PLASTIX FACTORY</strong>! 🧾</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Your order <strong>#0004612</strong> has been successfully received. We will notify you once it’s processed and shipped.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        View Order Details      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div></td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Vielen Dank für Ihre Bestellung bei <strong>PLASTIX FACTORY</strong>! 🧾</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Ihre Bestellung <strong>#0004612</strong> wurde erfolgreich aufgenommen. Wir benachrichtigen Sie, sobald sie bearbeitet und versendet wurde.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Bestelldetails anzeigen      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'order-status': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      An update regarding your order <strong>#0004612</strong>: 📦</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Current Status: <strong>Processing</strong>											</p>								  <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      We will notify you as soon as your order is dispatched.    </p>						</td></tr></table>						</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Eine Aktualisierung zu Ihrer Bestellung <strong>#0004612</strong>: 📦</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Aktueller Status: <strong>In Bearbeitung</strong>														</p>								  <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Wir benachrichtigen Sie, sobald Ihre Bestellung versendet wurde.    </p>				</td></tr></table>				</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'order-tracking': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Your order <strong>#0004612</strong> has been shipped! 🚚</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      You can track your shipment using the link below.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Track Your Order      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>										</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Ihre Bestellung <strong>#0004612</strong> wurde versendet! 🚚</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Sie können Ihre Sendung über den untenstehenden Link verfolgen.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Bestellung verfolgen      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
    'order-invoice': "<!DOCTYPE html><html lang='en'>	<head>		<meta charset='UTF-8'/>		<title>Welcome to COMCO EPP</title>		<meta name='viewport' content='width=device-width, initial-scale=1.0'/>		<!--[if mso]>		  <style type='text/css'>			.outlook-text16 { font-size:18px !important; }			.outlook-text18 { font-size:20px !important; }			.outlook-text14 { font-size:16px !important; }			.outlook-text13 { font-size:15px !important; }			.outlook-text11 { font-size:13px !important; }		  </style>		<![endif]-->	</head>	<body style='margin: 0; padding: 0; font-family: 'Arial', sans-serif; background-color: #f4f7fa; color: #333333;'>		<table width='100%' cellpadding='0' cellspacing='0' style='background-color: #f4f7fa;'>			<tr>				<td align='center' style='padding: 0; margin: 0;'>					<table width='360px' cellpadding='0' cellspacing='0' style='background-color: #ffffff; margin: 0px 0px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); overflow: hidden;'>						<!-- Header -->						<tr style='height:360px;'>							<td style='padding: 0; margin: 0;'><img alt='Plastix Factory' src='https://lh3.googleusercontent.com/pw/AP1GczNwixfExLwGTT28OTblHDz8h0AEINkaaMsFgNCWbwsVjJxdE9Q6UHbV8BdfQWiTnmFjXesmUth596k6iObbqfcDEYd2Ny1_5OzE1BvhYpHi5FqUDLEqqMsXbV0G4zOBEqVISGp_sSc5x_UbtBYkYYeRtQ=w1241-h544-s-no-gm?authuser=0' 								style='padding: 0px; text-align: center; background-size: cover; background-repeat: no-repeat; background-position: center;align-content: end; height: 490px;width:1150px;								display: block; border: 0; line-height: 0; font-size: 0; vertical-align: top;'></img></td>										</tr>							<tr>							<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px;'>							<table style='margin-bottom:45px;'>									  <tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      Your invoice for order <strong>#0004612</strong> is now available. 🧾</p></td>								  </tr><tr height='10px'><td></td></tr>												  <tr><td>								<p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0; word-break: break-word; word-wrap: break-word; '>      You can download it as a PDF using the link below.    </p>						</td></tr></table>										<div style='text-align: center; padding-bottom: 40px;'>											<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Download Invoice      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>										</div>									</td>								</tr>								<tr><td><hr></hr></td></tr>								<tr>									<td class='outlook-text16' style='padding: 40px 30px; word-break: break-word; word-wrap: break-word; white-space: normal; font-family: Arial, sans-serif; font-size: 16px; line-height: 24px; width: 100%;'>										<table style='margin-bottom:45px;'>											<tr><td><p class='outlook-text16' style='font-size: 16px; line-height: 1.6; margin: 0;'>      Ihre Rechnung für die Bestellung <strong>#0004612</strong> ist jetzt verfügbar. 🧾</p>				</td></tr><tr height='10px'><td></td></tr>								<tr><td>                <p class='outlook-text16' style='font-size: 16px;line-height: 1.6; margin: 0;'>      Sie können die PDF-Rechnung über den untenstehenden Link herunterladen.    </p>				</td></tr></table>										<!-- Button Container -->				<div style='text-align: center; padding-bottom: 40px;'>					<table role='presentation' border='0' cellpadding='0' cellspacing='0' width='100%' style='border-collapse: collapse;'>					  <tr>						<td align='center'>						  <table role='presentation' border='0' cellpadding='0' cellspacing='0' style='border-collapse: collapse; margin: auto;'>							<tr>							  <td aria-hidden='true' height='40' style='font-size: 40px; line-height: 40px; mso-line-height-rule: exactly;'>								&#xA0; </td>							</tr>							<tr>							  <td align='center' bgcolor='#2760b1' style='border-radius: 6px;'>								<a href='#'								   target='_blank'								   style='									 display: inline-block;									 font-size: 16px;									 font-family: Arial, sans-serif;									 color: #ffffff;									 text-decoration: none;									 padding: 12px 24px;									 border-radius: 6px;									 border: 1px solid #2760b1;									 font-weight: bold;								   '>        Rechnung herunterladen      </a>							  </td>							</tr>						  </table>						</td>					  </tr>					</table>				</div>											</td>										</tr>										<!-- Footer -->										<tr>											<td class='outlook-text13' style='background-color: #f0f4f8; padding: 30px 20px; text-align: center; font-size: 13px; color: #4a4a4a; border-top: 1px solid #d9e2ec;'>												<p class='outlook-text' style='margin: 0 0 10px 0; font-weight: bold; font-size: 14px;'>      🌍 Global Offices:    </p>												<p style='margin: 4px 0 14px 0; line-height: 1.5;'>      COMCO EPP Austria – COMCO Nylon Germany – COMCO EPP Middle East DMCC – COMCO EPP East Asia & PI Division    </p>												<p class='outlook-text13' style='margin: 0 0 10px 0; font-weight: bold; font-size: 13px;'>      🌐 Explore more about our global presence:    </p>												<p style='margin: 10px 0;'>													<a href='https://www.comco-epp.com' style='color: #1972b8; text-decoration: none;'>        www.plastixfactory.com      </a>												</p>												<p class='outlook-text11' style='margin-top: 20px; font-size: 11px; color: #999;'>      © 2025 PLASTIX FACTORY. All rights reserved.    </p>											</td>											</tr>										</table>									</td>								</tr>							</table>						</body>					</html>",
  };

  public  emailTypes: string[] = [
    'onboarding',
    'instructions',
    'register',
    'otp-verification',
    'reset-password',
    'company-setup',
    'order-placed',
    'order-status',
    'order-tracking',
    'order-invoice'
  ];

  readonly APIUrl = "https://localhost:7234/api/";
  //  readonly APIUrl = myGlobals.serviceurl;
  //LIVE URL
  // readonly APIUrl = "http://64.20.61.114/MASAB2B/api/";
  public editProductDataDetails: any = [];

  public user: UserType = {
    id: localStorage.getItem('id'),
    name: localStorage.getItem('name'),
    type: localStorage.getItem('type'),
    roleId: parseInt(localStorage.getItem('roleId') || '0'),
    abilities: localStorage.getItem('abilities') ? JSON.parse(localStorage.getItem('abilities') || '{}') : {},
    customMargin: localStorage.getItem('customMargin') ? parseFloat(localStorage.getItem('customMargin') || '0') : 0,
    generalMargin: localStorage.getItem('generalMargin') ? parseFloat(localStorage.getItem('generalMargin') || '0') : 0,  
  };

  private messageSource = new BehaviorSubject(this.editProductDataDetails);
  currentMessage = this.messageSource.asObservable();



  constructor(private httpClient: HttpClient, private router: Router) { }
  changeMessage(message: string) {
    this.messageSource.next(message)

    this.router.navigate(['/editproduct']);
    console.log(this.messageSource);
  }


  toggleNavbar(): void {
    this.showMobileNavbar = !this.showMobileNavbar;
  }

  getProducts(): Observable<any[]> {


    return this.httpClient.get<any>(this.APIUrl + 'Accounts/GetAllUser');
  }

  getMandants(): Observable<string[]> {
    return this.httpClient.get<string[]>(this.APIUrl + 'Accounts/mandants', {
      headers: this.buildAuthHeaders()
    });
  }

  getPriceGroups(): Observable<string[]> {
    return this.httpClient.get<string[]>(this.APIUrl + 'Accounts/price-groups', {
      headers: this.buildAuthHeaders()
    });
  }

  setCompanyAttributes(payload: { companyId: number; mandant: string; priceGroup: string }) {
    return this.httpClient.post(this.APIUrl + 'Accounts/SetMandant', payload, {
      headers: this.buildAuthHeaders()
    });
  }
  postProducts(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    console.log(value);
    return this.httpClient.post(this.APIUrl + 'Products/SaveProducts', value, { headers: headers });

  }
  //tyre brand price 
  posttyrebrandprice(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/Savetyrebrandprice', value, { headers: headers });

  }
  gettyrebrandprice() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAlltyrebrandprice');
  }

  //tyrebrands

  posttyrebrand(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/Savetyrebrand', value, { headers: headers });

  }
  gettyrebrand() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAlltyrebrand');
  }
  //Categories
  postCategory(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveCategories', value, { headers: headers });

  }
  getCategories() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllCategories');
  }
  //SubCategories
  postSubCategory(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveSubCategories', value, { headers: headers });

  }

 

  getSubCategories() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllSubCategories');
  }
  getSubCategoriesbycategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Products/GetAllSubCategoriesbycategory?id=' + value);
  }

  //Service Categories
  postserviceCategory(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveServiceCategories', value, { headers: headers });

  }
  getserviceCategories() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllServiceCategories');
  }
  //ServiceSubCategories
  postServiceSubCategory(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveServiceSubCategories', value, { headers: headers });

  }
  getServiceSubCategories() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllServiceSubCategories');
  }
  getServiceSubCategoriesbycategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Products/GetAllServiceSubCategoriesbycategory?id=' + value);
  }
  //Attributes
  postAttribute(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveAttributes', value, { headers: headers });

  }
  getAttribute() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllAttributes');
  }
  //service price

  postServicePrice(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveServicePrice', value, { headers: headers });

  }
  getServicePrice() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllServicPrice');
  }
  deleteServiceprice(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteServicePrice?id=' + value);
  }
  //Brands
  postBrands(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveBrands', value, { headers: headers });

  }
  getBrands() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllBrands');
  }
  //Brands tyre images
  posttyreimagesBrands(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SavetyreimageBrands', value, { headers: headers });

  }
  // Vehicle


  postVehicles(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/Savevehicle', value, { headers: headers });

  }
  getVehicles() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllVehicles');
  }

  //driver




  postDriver(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/Savedriver', value, { headers: headers });

  }
  getDriver() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllDriver');
  }
  deleteDriver(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/Deletedriver?id=' + value);
  }
  GetbyIDDriver(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIddriverss?id=' + value);
  }
  gettyreimagesBrands() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAlltyreimageBrands');
  }
  deleteVehicels(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteVehicle?id=' + value);
  }
  deleteSubCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteSubCategories?id=' + value);
  }
  deleteCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteCategories?id=' + value);
  }
  deletetyrebrand(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/Deletetyrebrands?id=' + value);
  }
  deleteServiceSubCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteServiceSubCategories?id=' + value);
  }
  deleteServiceCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteServiceCategories?id=' + value);
  }
  deleteAttributes(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteAttributes?id=' + value);
  }

  deleteBrands(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteBrands?id=' + value);
  }
  deletetyreimagesBrands(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeletetyreimageBrands?id=' + value);
  }
  GetbyIDCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdCategories?id=' + value);
  }
  GetbyIDVehicles(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdVehcless?id=' + value);
  }
  GetbyIDtyrebrand(value: any) {

    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdtyrebrand?id=' + value);
  }
  GetbyIDtyrebrandprice(value: any) {

    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdtyrebrandprices?id=' + value);
  }
  GetbyIDServiceprice(value: any) {

    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdServicePrice?id=' + value);
  }
  GetbyIDSubCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdSubCategories?id=' + value);
  }
  GetbyIDServiceCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdServiceCategories?id=' + value);
  }
  GetbyIDServiceSubCategory(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdServiceSubCategories?id=' + value);
  }
  GetbyIDAttribute(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdAttributes?id=' + value);
  }
  GetbyIDBrands(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdBrands?id=' + value);
  }
  GetbyIDtyreimagesBrands(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdtyreimageBrands?id=' + value);
  }
  GetbyIDProducts(value: any) {
    return this.httpClient.get(this.APIUrl + 'Products/GetByIdProducts?id=' + value);
  }
  deleteProduct(value: any) {
    return this.httpClient.get(this.APIUrl + 'Account/DeleteProducts?id=' + value);
  }
  PostFile(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Products/UploadProductss', file, { headers: headers });
  }
  PostFile2(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Products/MultiImageUpload', file, { headers: headers });
  }


  PostImageBrand(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/UploadBrands', file, { headers: headers });
  }
  PostService(value: any) {


    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveService', value, { headers: headers });
  }
  getService() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllServices');
  }
  deleteService(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteService?id=' + value);
  }
  GetbyIDService(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdService?id=' + value);
  }
  PostImageSub(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/UploadSub', file, { headers: headers });
  }


  //banners
  postBanners(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveBannerss', value, { headers: headers });

  }
  PostImageBanners(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/UploadBanners', file, { headers: headers });
  }
  getBanners() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllBanners');
  }
  deleteBanners(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteBanners?id=' + value);
  }
  GetbyIDBanners(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdBanners?id=' + value);
  }


  // users

  postUsers(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveUserss', value, { headers: headers });

  }


  getUsers() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllUserss');
  }
  deleteUsers(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteUserss?id=' + value);
  }
  deleteCompany(value: any) {
    return this.httpClient.get(this.APIUrl + 'Accounts/DeleteUser?id=' + value);
  }
  GetbyIDUsers(value: any) {
    return this.httpClient.get(this.APIUrl + 'Accounts/GetByIdUser?id=' + value);
  }
  //filterdata

  postcarfilter(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveAllCarfilter', value, { headers: headers });

  }

  getcarfilter() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllcarfilter');
  }
  deletecarfilter(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteCarfilter?id=' + value);
  }
  GetbyIDcarfilter(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdcarfilter?id=' + value);
  }
  // contacts

  postContacts(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveContacts', value, { headers: headers });

  }

  getContacts() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllContacts');
  }
  deleteContacts(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteContacts?id=' + value);
  }
  GetbyIDContacts(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdContact?id=' + value);
  }


  //Admin users

  // postAdminUsers(value: any) {

  //   const headers = new HttpHeaders();
  //   headers.append('Content-Type', 'application/json;charset=utf-8');
  //   headers.append('Accept', 'application/json');
  //   return this.httpClient.post(this.APIUrl + 'Settings/SaveAdminUserss', value, { headers: headers });
  // }
  // getAdminUsers() {
  //   return this.httpClient.get(this.APIUrl + 'Settings/GetAllAdminUsers');
  // }
  // deleteAdminUsers(value: any) {
  //   return this.httpClient.get(this.APIUrl + 'Settings/DeleteAdminUserss?id=' + value);
  // }
  // GetbyIDAdminUsers(value: any) {
  //   return this.httpClient.get(this.APIUrl + 'Settings/GetByIdAdminUsers?id=' + value);
  // }
  // getAdminLogin(value: any) {
  //   const headers = new HttpHeaders();
  //   headers.append('Content-Type', 'application/json;charset=utf-8');
  //   headers.append('Accept', 'application/json');
  //   return this.httpClient.post(this.APIUrl + 'Settings/GetUserByAdminEmail', value, { headers: headers });

  // }

  //Send Email

  sendEmail(payload: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Accounts/SendMail', payload, { headers: headers });
  }

  //Email Logs

  getEmailLogs(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.APIUrl + 'Settings/GetEmailLogs', {
      headers: this.buildAuthHeaders()
    });
  }


  // Blogs
  postBlogs(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveBlogss', value, { headers: headers });

  }
  PostImageBlogs(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/UploadBlogss', file, { headers: headers });
  }
  getBlogs() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllBlogs');
  }
  deleteBlogs(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteBlogs?id=' + value);
  }
  GetbyIDBlogs(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdBlogss?id=' + value);
  }


  //metamain
  postmetamain(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveMetaMain', value, { headers: headers });

  }

  getmetamain() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllMetaMain');
  }
  deletemetamain(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteMetaMain?id=' + value);
  }
  GetbyIDmetamain(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdMetaMain?id=' + value);
  }

  //dod
  postBannersdod(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/SaveBannerssdod', value, { headers: headers });

  }
  PostImageBannersdod(file: any) {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Settings/UploadBanners', file, { headers: headers });
  }
  getBannersdod() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllBannersdod');
  }
  deleteBannersdod(value: any) {
    alert(value);
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteBannersdods?id=' + value);
  }
  GetbyIDBannersdod(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdBannersdod?id=' + value);
  }

  //save draft


  publish(value: any, id: any) {

    return this.httpClient.get(this.APIUrl + 'Accounts/Publish?value=' + value + '&id=' + id);

  }

  block(value: any, id: any) {

    return this.httpClient.get(this.APIUrl + 'Accounts/Block?value=' + value + '&id=' + id);

  }


  //Admin users

  getActivityLogs(): Observable<Activitylog[]> {
    return this.httpClient.get<Activitylog[]>(this.APIUrl + 'Logging/users/' + this.user.id, {
      headers: this.buildAuthHeaders()
    });
  }
  postAdminUsers(value: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    return this.httpClient.post(this.APIUrl + 'Settings/SaveAdminUserss', value, { headers: headers });
  }
  getAdminUsers() {
    return this.httpClient.get(this.APIUrl + 'Settings/GetAllAdminUsers');
  }
  deleteAdminUsers(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/DeleteAdminUserss?id=' + value);
  }
  GetbyIDAdminUsers(value: any) {
    return this.httpClient.get(this.APIUrl + 'Settings/GetByIdAdminUsers?id=' + value);
  }
  getAdminLogin(value: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    const res = this.httpClient.post(this.APIUrl + 'Settings/GetUserByAdminEmail', value, { headers: headers });
    return res;
  }


  logIn(value: any) {
    localStorage.setItem("id", value.id);
    localStorage.setItem("name", value.name);
    localStorage.setItem("type", value.type);
    localStorage.setItem("roleId", value.rolesId);

    let abilities: Record<string, string[]> = {};
    if (value.roles && value.roles.rolesAbilities) {
      abilities = value.roles.rolesAbilities.reduce((acc: any, roleAbility: any) => {
        if (roleAbility.abilities) {
          if (!acc[roleAbility.abilities.module]) {
            acc[roleAbility.abilities.module] = [];
          }
          acc[roleAbility.abilities.module].push(roleAbility.abilities.action);
        }
        return acc;
      }, {});
    } else if (value.abilities) {
      abilities = value.abilities;
    }
    if (!Object.keys(abilities).length) {
      abilities = { __all__: ['*'] };
    }

    localStorage.setItem("abilities", JSON.stringify(abilities));
    if (value.token) {
      localStorage.setItem('token', value.token);
    }
    
    this.user = {
      id: value.id,
      name: value.name,
      type: value.type,
      roleId: value.rolesId,
      abilities,
      customMargin: value.customMargin,
      generalMargin: value.generalMargin
    };
  }

  logOut(): Observable<any> {
    const headers = new HttpHeaders();
    
    const ActivitylogBody = new Activitylog(parseInt(localStorage.getItem('id') || '0'), "AdminUsers", parseInt(localStorage.getItem('id') || '0'), "Logout", `${localStorage.getItem('name')} logged out`, new Date().toISOString());

    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    localStorage.removeItem('token');
    return this.httpClient.post(this.APIUrl + 'Logging', ActivitylogBody, { headers: headers });
  }

  // rating

  getRating() {
    return this.httpClient.get(this.APIUrl + 'Order/GetAllRatingItems');
  }



  // Register

  postREGISTER(value: any) {

    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post(this.APIUrl + 'Accounts/SaveUser', value, { headers: headers });

  }

  getREGISTER() {
    return this.httpClient.get(this.APIUrl + 'Accounts/GetAllUser');
  }
  getRecentREGISTER() {
    return this.httpClient.get(this.APIUrl + 'Accounts/get-recent-companies');
  }

  deleteREGISTER(value: any) {
    return this.httpClient.get(this.APIUrl + 'Accounts/DeleteUser?id=' + value);
  }
  GetbyIDREGISTER(value: any) {
    return this.httpClient.get(this.APIUrl + 'Accounts/GetByIdUser?id=' + value);
  }


  // roles and permissions

  getAllRoles(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.APIUrl + 'RolesAbilities/get-roles');
  }

  getAllAbilities(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.APIUrl + 'RolesAbilities/get-modules-abilities');
  }

  modifyRolesAbilities(payload: any): Observable<any> {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post<any>(this.APIUrl + 'RolesAbilities/modify-roles-abilities', payload, { headers: headers });
  }

  addRole(payload: {
    name: string;
  }): Observable<Role> {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.post<any>(this.APIUrl + 'RolesAbilities/create-role', payload, { headers: headers });
  }
  
  updateRole(payload: {
    id: number;
    name: string;
  }): Observable<Role> {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.put<any>(this.APIUrl + 'RolesAbilities/update-role', payload, { headers: headers });
  }
  
  deleteRole(roleId: number): Observable<Role[]> {
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json;charset=utf-8');
    headers.append('Accept', 'application/json');
    return this.httpClient.delete<any>(this.APIUrl + 'RolesAbilities/delete-role?roleId=' + roleId, { headers: headers });
  }


  // Orders
  fetchOrders(): Observable<Order[]> {
    return this.httpClient.get<Order[]>(this.APIUrl + 'Orders/GetAllOrders');
  }

  getOrderDetails(orderId: string): Observable<OrderItem[]> {
    return this.httpClient.get<OrderItem[]>(this.APIUrl + `Orders/GetOrderItems/${orderId}`);
  }

  getOrderFile(path: string): Observable<Blob> {
    return this.httpClient.get(this.APIUrl + `Orders/DownloadFile?path=${path}`, {
      responseType: 'blob'
    });
  }

  // ---------------- DOWNLOAD DOCUMENTS ----------------
  uploadDocument(formData: FormData): Observable<DownloadDocument> {
    return this.httpClient.post<DownloadDocument>(this.APIUrl + 'DownloadDocument/upload', formData, {
      headers: this.buildAuthHeaders()
    });
  }

  getDocuments(): Observable<DownloadDocument[]> {
    return this.httpClient.get<DownloadDocument[]>(this.APIUrl + 'DownloadDocument/list', {
      headers: this.buildAuthHeaders()
    });
  }

  downloadDocument(path: string): Observable<Blob> {
    let params = new HttpParams().set('path', path);
    return this.httpClient.get(this.APIUrl + 'DownloadDocument/DownloadFile', {
      headers: this.buildAuthHeaders(),
      params,
      responseType: 'blob'
    });
  }

  deleteDocument(id: number): Observable<void> {
    return this.httpClient.delete<void>(this.APIUrl + 'DownloadDocument/' + id, {
      headers: this.buildAuthHeaders()
    });
  }

  private buildAuthHeaders(): HttpHeaders {
    let headers = new HttpHeaders();
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('id');

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    if (userId) {
      headers = headers.set('Userid', userId.replace(/"/g, ''));
    }

    return headers;
  }
}
