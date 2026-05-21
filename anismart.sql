-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: anismart
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `accountverifications`
--

DROP TABLE IF EXISTS `accountverifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `accountverifications` (
  `verification_images` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `remarks` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `resident_account_id` int DEFAULT NULL,
  UNIQUE KEY `resident_account_id` (`resident_account_id`),
  CONSTRAINT `AccountVerifications_ibfk_1` FOREIGN KEY (`resident_account_id`) REFERENCES `residentaccounts` (`resident_account_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `accountverifications`
--

LOCK TABLES `accountverifications` WRITE;
/*!40000 ALTER TABLE `accountverifications` DISABLE KEYS */;
INSERT INTO `accountverifications` VALUES ('http://localhost:8081/uploads/anislag_directory/general/1778704567012_validid.png|http://localhost:8081/uploads/anislag_directory/general/1778704567036_selfieholdingvalidid.png',NULL,2),('http://localhost:8081/uploads/anislag_directory/general/1778797102875_validid.png|http://localhost:8081/uploads/anislag_directory/general/1778797102887_selfieholdingvalidid.png',NULL,3),('http://localhost:8081/uploads/anislag_directory/general/1778868031354_validid.png|http://localhost:8081/uploads/anislag_directory/general/1778868031421_selfieholdingvalidid.png',NULL,4);
/*!40000 ALTER TABLE `accountverifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `role` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `first_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `middle_initial` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `last_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `suffix` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `contact_number` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `profile_image_link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `resident_account_id` int DEFAULT NULL,
  PRIMARY KEY (`admin_id`),
  KEY `resident_account_id` (`resident_account_id`),
  CONSTRAINT `Admins_ibfk_1` FOREIGN KEY (`resident_account_id`) REFERENCES `residentaccounts` (`resident_account_id`) ON DELETE SET NULL ON UPDATE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'SUPERADMIN','Jevah','B','Montas',NULL,'jevahrea@gmail.com','$2a$08$S1LlFPH5a3ji1dpIU.ooReWrO5mMSVrNHd0TXMmz8TJSaYqt74s0u',NULL,NULL,'2026-05-14 03:44:24','2026-05-14 03:44:24',NULL),(2,'ADMIN','Jeffrey',NULL,'Banico',NULL,'jeffrey@gmail.com','$2a$08$md2JyJsY7zj9.W9kePoC1uPDmj/BpTc9K7zWtlNCbqs9Z5NKpmQ96','09074353622','http://localhost:8081/uploads/admin_profile/admin_profile/1778796119662_1292566.png','2026-05-15 06:01:59','2026-05-15 06:01:59',NULL);
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangayblotters`
--

DROP TABLE IF EXISTS `barangayblotters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangayblotters` (
  `barangay_blotter_id` int NOT NULL AUTO_INCREMENT,
  `complainants` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `respondents` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `witnesses` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `incident_date` datetime DEFAULT NULL,
  `incident_details` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `incident_location` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `evidence_link` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contact_number` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `narrative` varchar(5000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int DEFAULT '1',
  `remarks` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  `book_number` int NOT NULL,
  `page_number` int NOT NULL,
  `barangay_case_type_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_blotter_id`),
  KEY `barangay_id` (`barangay_id`),
  KEY `barangay_case_type_id` (`barangay_case_type_id`),
  CONSTRAINT `BarangayBlotters_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `BarangayBlotters_ibfk_2` FOREIGN KEY (`barangay_case_type_id`) REFERENCES `barangaycasetypes` (`barangay_case_type_id`) ON DELETE SET NULL ON UPDATE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangayblotters`
--

LOCK TABLES `barangayblotters` WRITE;
/*!40000 ALTER TABLE `barangayblotters` DISABLE KEYS */;
INSERT INTO `barangayblotters` VALUES (1,'Sara Duterte','BB Marcos','Robin Padilla','2026-05-15 03:00:00','It goes like this and goes like that. ','Just somewhere','1778836048533_hq720.pdf','09074243744','sara@gmail.com',NULL,1,NULL,'2026-05-15 17:07:28','2026-05-15 17:07:28',1,0,0,NULL);
/*!40000 ALTER TABLE `barangayblotters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangaycasetypes`
--

DROP TABLE IF EXISTS `barangaycasetypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangaycasetypes` (
  `barangay_case_type_id` int NOT NULL AUTO_INCREMENT,
  `case` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `details` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`barangay_case_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangaycasetypes`
--

LOCK TABLES `barangaycasetypes` WRITE;
/*!40000 ALTER TABLE `barangaycasetypes` DISABLE KEYS */;
INSERT INTO `barangaycasetypes` VALUES (1,'UNLAWFUL USE OF MEANS OF PUBLICATION AND UNLAWFUL\r\nUTTERANCES','(ART. 154)'),(2,'ALARMS AND SCANDALS','(ART. 155)'),(3,'USING FALSE CERTIFICATES','(ART. 175)'),(4,'USING FICTITIOUS NAMES AND CONCEALING TRUE NAMES','(ART. 178)'),(5,'ILLEGAL USE OF UNIFORMS AND INSIGNIAS','(ART. 179)'),(6,'PHYSICAL INJURIES INFLICTED IN A TUMULTUOUS AFFRAY','(ART. 252)'),(7,'GIVING ASSISTANCE TO CONSUMMATED SUICIDE','(ART. 253)'),(8,'RESPONSIBILITY OF PARTICIPANTS IN A DUEL IF ONLY\r\nPHYSICAL INJURIES ARE INFLICTED OR NO PHYSICAL INJURIES\r\nHAVE BEEN INFLICTED','(ART. 260)'),(9,'LESS SERIOUS PHYSICAL INJURIES','(ART. 265)'),(10,'SLIGHT PHYSICAL INJURIES AND MALTREATMENT','(ART. 266)'),(11,'UNLAWFUL ARREST','(ART. 269)'),(12,'INDUCING A MINOR TO ABANDON HIS/HER HOME','(ART. 271)'),(13,'ABANDONMENT OF A PERSON IN DANGER AND\r\nABANDONMENT OF ONE’S OWN VICTIM','(ART. 275)'),(14,'ABANDONING A MINOR (A CHILD UNDER SEVEN [7] YEARS\r\nOLD)','(ART. 276)'),(15,'ABANDONMENT OF A MINOR BY PERONS ENTRUSTED WITH\r\nHIS/HER CUSTODY; INDIFFERENCE OF PARENTS','(ART. 277)'),(16,'QUALIFIED TRESSPASS TO DWELLING (WITHOUT THE USE OF\nVIOLENCE AND INTIMIDATION).','(ART. 280)'),(17,'OTHER FORMS OF TRESSPASS','(ART. 281)'),(18,'LIGHT THREATS','(ART. 283)'),(19,'OTEHR LIGHT THREATS','(ART. 285)'),(20,'GRAVE COERCION','(ART. 286)'),(21,'LIGHT COERCION','(ART. 287)'),(22,'OTHER SIMILAR COERCION (COMPULSARY PURCAHSE OF MERCHANDISE AND PAYMENT OF WAGES BY MEANS OF TOKENS)','(ART. 288)'),(23,'FORMATION, MAINTENANCE AND PROHIBITION OF\r\nCOMBINATION OF CAPITAL OR LABOR THROUGH VIOLENCE\r\nOR THREATS','(ART. 289)'),(24,'DISCOVERING SECRETS THROUGH SEIZURE AND\r\nCORRESPONDENCE','(ART. 290)'),(25,'REVEALING SECRETS WITH ABUSE OF AUTHORITY','(ART. 291)'),(26,'THEFT (IF THE VALUE OF THE PROPERTY STOLEN DOES NOT EXCEED P50.00)','(ART. 309)'),(27,'QUALIFIED THEFT (IF THE AMOUNT DOES NOT EXCEED\r\nP500)','(ART. 310)'),(28,'OCCUPATION OF REAL PROPERTY OR USURPATION OF REAL\r\nRIGHTS IN PROPERTY','(ART. 312)'),(29,'ALTERING BOUNDARIES OR LANDMARK','(ART. 313)'),(30,'SWINDLING OR ESTAFA (IF THE AMOUNT DOES NOT\r\nEXCEED P200.00)','(ART. 315)'),(31,'OTHER FORMS OF SWINDLING','(ART. 316)'),(32,'SWINDLING A MINOR','(ART. 317)'),(33,'OTHER DECEITS','(ART. 318)'),(34,'REMOVAL, SALE OR PLEDGE OF MORTGAGED PROPERTY','(ART. 319)'),(35,'SPECIAL CASES OF MALICIOUS MISCHIEF (IF THE VALUE OF\r\nTHE DAMAGED PROPERTY DOES NOT EXCEED P1,000.00)','(ART. 328)'),(36,'OTHER MISCHIEFS (IF THE VALUE OF THE DAMAGED\r\nPROPERTY DOES NOT EXCEED P1,000.00).','(ART. 329)'),(37,'SIMPLE DEDUCTION','(ART. 338)'),(38,'ACTS OF LASCIVIOUSNESS WITH THE CONSENT OF THE\r\nOFFENDED PARTY','(ART. 339)'),(39,'THREATENING TO PUBLISH AND OFFER TO PREVENT SUCH\r\nPUBLICATION FOR COMPENSATION','(ART. 356)'),(40,'PROHIBITING PUBLICATION OF ACTS REFERRED TO IN THE\r\nCOURSE OF OFFICIAL PROCEEDINGS','(ART. 357)'),(41,'INCRIMINATING INNOCENT PERSONS','(ART. 363)'),(42,'INTRIGUING AGAINST HONOR','(ART. 364)'),(43,'ISSUING CHECKS WITHOUT SUFFICIENT FUNDS','(BP. 22)'),(44,'FENCING OF STOLEN PROPERTIES IF THE PROPERTY\r\nINVOLVED IS NOT MORE THAN P50.00','(PD. 1612)');
/*!40000 ALTER TABLE `barangaycasetypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangaydocumentrequests`
--

DROP TABLE IF EXISTS `barangaydocumentrequests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangaydocumentrequests` (
  `barangay_document_request_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `home_address` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `age` int NOT NULL,
  `birthdate` date DEFAULT NULL,
  `gender` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `civil_status` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact_number` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `purpose` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `captured_fee` float(10,2) DEFAULT NULL,
  `claim_date` datetime DEFAULT NULL,
  `ticket_code` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `request_status` int DEFAULT '1',
  `payment_status` int DEFAULT '1',
  `issued_at` date DEFAULT NULL,
  `paid_at` date DEFAULT NULL,
  `or_number` int DEFAULT NULL,
  `remarks` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  `barangay_document_setting_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_document_request_id`),
  KEY `barangay_id` (`barangay_id`),
  KEY `barangay_document_setting_id` (`barangay_document_setting_id`),
  CONSTRAINT `BarangayDocumentRequests_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `BarangayDocumentRequests_ibfk_2` FOREIGN KEY (`barangay_document_setting_id`) REFERENCES `barangaydocumentsettings` (`barangay_document_setting_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangaydocumentrequests`
--

LOCK TABLES `barangaydocumentrequests` WRITE;
/*!40000 ALTER TABLE `barangaydocumentrequests` DISABLE KEYS */;
INSERT INTO `barangaydocumentrequests` VALUES (1,'Ma. Cristina Alianza','Maroroy, Daraga, Albay',22,'2003-08-30','F','S','09074342744','cristina@gmail.com','Just because',0.00,'2026-05-15 05:24:00','AL1PrRGOT26f',1,1,NULL,NULL,NULL,NULL,'2026-05-15 05:25:42','2026-05-15 05:25:42',1,1),(2,'Bato Dela Rosa','Zone 4, Anislag Daraga Albay',36,'1990-03-30','M','W','09074342744','bato@gmail.com','Just because',0.00,'1785-08-17 00:16:08','N7BXvLC2_OIx',1,1,NULL,NULL,NULL,NULL,'2026-05-15 05:40:46','2026-05-15 05:40:46',1,1),(3,'Cristina Alianza','Zone 4. Anislag',26,'2000-02-04','F','M','09074342722','tinay@gmail.com','Just because',0.00,'1786-04-12 06:21:08','j7c9yqt50Abf',1,1,NULL,NULL,NULL,NULL,'2026-05-16 10:28:49','2026-05-16 10:28:49',1,1);
/*!40000 ALTER TABLE `barangaydocumentrequests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangaydocumentsettings`
--

DROP TABLE IF EXISTS `barangaydocumentsettings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangaydocumentsettings` (
  `barangay_document_setting_id` int NOT NULL AUTO_INCREMENT,
  `other_requirements` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fee` float(10,2) NOT NULL DEFAULT '0.00',
  `validity` int NOT NULL DEFAULT '90',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `barangay_id` int DEFAULT NULL,
  `document_type_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_document_setting_id`),
  KEY `barangay_id` (`barangay_id`),
  KEY `document_type_id` (`document_type_id`),
  CONSTRAINT `BarangayDocumentSettings_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `BarangayDocumentSettings_ibfk_2` FOREIGN KEY (`document_type_id`) REFERENCES `documenttypes` (`document_type_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangaydocumentsettings`
--

LOCK TABLES `barangaydocumentsettings` WRITE;
/*!40000 ALTER TABLE `barangaydocumentsettings` DISABLE KEYS */;
INSERT INTO `barangaydocumentsettings` VALUES (1,NULL,0.00,90,'2026-05-14 03:46:31',1,1),(2,NULL,0.00,90,'2026-05-14 03:46:31',1,2),(3,NULL,0.00,90,'2026-05-14 03:46:31',1,3),(4,NULL,0.00,90,'2026-05-14 03:46:31',1,4);
/*!40000 ALTER TABLE `barangaydocumentsettings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangaygalleries`
--

DROP TABLE IF EXISTS `barangaygalleries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangaygalleries` (
  `barangay_gallery_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `directory` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_gallery_id`),
  KEY `barangay_id` (`barangay_id`),
  CONSTRAINT `BarangayGalleries_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangaygalleries`
--

LOCK TABLES `barangaygalleries` WRITE;
/*!40000 ALTER TABLE `barangaygalleries` DISABLE KEYS */;
/*!40000 ALTER TABLE `barangaygalleries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangayhotlines`
--

DROP TABLE IF EXISTS `barangayhotlines`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangayhotlines` (
  `barangay_hotline_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `number` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_hotline_id`),
  KEY `barangay_id` (`barangay_id`),
  CONSTRAINT `barangayhotlines_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangayhotlines`
--

LOCK TABLES `barangayhotlines` WRITE;
/*!40000 ALTER TABLE `barangayhotlines` DISABLE KEYS */;
/*!40000 ALTER TABLE `barangayhotlines` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangayordinances`
--

DROP TABLE IF EXISTS `barangayordinances`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangayordinances` (
  `barangay_ordinance_id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ordinance_link` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_ordinance_id`),
  KEY `barangay_id` (`barangay_id`),
  CONSTRAINT `BarangayOrdinances_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangayordinances`
--

LOCK TABLES `barangayordinances` WRITE;
/*!40000 ALTER TABLE `barangayordinances` DISABLE KEYS */;
INSERT INTO `barangayordinances` VALUES (1,'BARANGAY ORDINANCE NO. BO-004: S-2009','AN ORDINANCE STRICTLY IMPLEMENTING A \"NO DISCRIMINATION\" POLICY FOR THE LESBIAN, GAY,\r\nBISEXUAL AND TRANS GENDER (LGBT) MEMBERS OF THE COMMUNITY OF THIS BARANGAY.\r\n\r\nWHEREAS, the existence of Lesbians, Gays, Bisexuals and Transgender has become an accepted\r\nfact in all facets of the society in all aspects of human endeavor, not only locally but in a global\r\nproportion;',NULL,'2026-05-16 03:04:04','2026-05-16 03:04:04',1),(2,'Ordinance #444','AN ORDINANCE STRICTLY IMPLEMENTING A \"NO DISCRIMINATION\" POLICY FOR THE LESBIAN, GAY,\r\nBISEXUAL AND TRANS GENDER (LGBT) MEMBERS OF THE COMMUNITY OF THIS BARANGAY.\r\n\r\nWHEREAS, the existence of Lesbians, Gays, Bisexuals and Transgender has become an accepted\r\nfact in all facets of the society in all aspects of human endeavor, not only locally but in a global\r\nproportion;',NULL,'2026-05-16 03:04:18','2026-05-16 03:04:18',1);
/*!40000 ALTER TABLE `barangayordinances` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangaypermissions`
--

DROP TABLE IF EXISTS `barangaypermissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangaypermissions` (
  `barangay_permission_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY (`barangay_permission_id`)
) ENGINE=InnoDB AUTO_INCREMENT=40 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangaypermissions`
--

LOCK TABLES `barangaypermissions` WRITE;
/*!40000 ALTER TABLE `barangaypermissions` DISABLE KEYS */;
INSERT INTO `barangaypermissions` VALUES (1,'create_post'),(3,'barangay_profile'),(6,'update_resident_profile'),(11,'delete_resident_profile'),(13,'barangay_feedbacks'),(14,'barangay_officials'),(18,'document_requests'),(21,'blotter_records'),(27,'hotlines'),(31,'create_post_as_barangay'),(34,'create_resident'),(35,'barangay_accounts'),(36,'barangay_role'),(38,'barangay_gallery');
/*!40000 ALTER TABLE `barangaypermissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangayrolepermissions`
--

DROP TABLE IF EXISTS `barangayrolepermissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangayrolepermissions` (
  `barangay_role_id` int NOT NULL,
  `barangay_permission_id` int NOT NULL,
  PRIMARY KEY (`barangay_role_id`,`barangay_permission_id`),
  KEY `barangay_permission_id` (`barangay_permission_id`),
  CONSTRAINT `barangayrolepermissions_ibfk_1` FOREIGN KEY (`barangay_role_id`) REFERENCES `barangayroles` (`barangay_role_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `barangayrolepermissions_ibfk_2` FOREIGN KEY (`barangay_permission_id`) REFERENCES `barangaypermissions` (`barangay_permission_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangayrolepermissions`
--

LOCK TABLES `barangayrolepermissions` WRITE;
/*!40000 ALTER TABLE `barangayrolepermissions` DISABLE KEYS */;
INSERT INTO `barangayrolepermissions` VALUES (1,1),(3,1),(1,3),(3,3),(1,6),(3,6),(1,11),(3,11),(1,13),(3,13),(1,14),(3,14),(1,18),(3,18),(1,21),(3,21),(1,27),(3,27),(1,31),(3,31),(1,34),(3,34),(1,35),(3,35),(1,36),(3,36),(1,38),(3,38);
/*!40000 ALTER TABLE `barangayrolepermissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangayroles`
--

DROP TABLE IF EXISTS `barangayroles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangayroles` (
  `barangay_role_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_id` int DEFAULT NULL,
  PRIMARY KEY (`barangay_role_id`),
  KEY `barangay_id` (`barangay_id`),
  CONSTRAINT `barangayroles_ibfk_1` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangayroles`
--

LOCK TABLES `barangayroles` WRITE;
/*!40000 ALTER TABLE `barangayroles` DISABLE KEYS */;
INSERT INTO `barangayroles` VALUES (1,'SUPERADMIN','2026-05-14 03:45:58','2026-05-14 03:45:58',1),(2,'RESIDENT','2026-05-14 03:45:58','2026-05-14 03:45:58',1),(3,'STAFF','2026-05-15 07:02:57','2026-05-15 07:02:57',1);
/*!40000 ALTER TABLE `barangayroles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `barangays`
--

DROP TABLE IF EXISTS `barangays`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `barangays` (
  `barangay_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `logo` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `cover_image_link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `bio` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `lat` double DEFAULT '13.138338901077008',
  `lng` double DEFAULT '123.73456656932832',
  `vision` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `mission` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `goals` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `pinned_post` int DEFAULT NULL,
  `citizen_charter` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `health_schedule` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `directory` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`barangay_id`),
  KEY `pinned_post` (`pinned_post`),
  CONSTRAINT `Barangays_ibfk_1` FOREIGN KEY (`pinned_post`) REFERENCES `posts` (`post_id`) ON DELETE SET NULL ON UPDATE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `barangays`
--

LOCK TABLES `barangays` WRITE;
/*!40000 ALTER TABLE `barangays` DISABLE KEYS */;
INSERT INTO `barangays` VALUES (1,'Anislag',NULL,NULL,'An amazing Town','Barangay Anislag, Daraga, Albay',13.0713,123.7037,'A united, peaceful, safe, and sustainable community where empowered residents enjoy a high quality of life through transparent, responsive, and excellent governance. haha','To uphold excellence in public service by implementing sustainable programs, promoting economic opportunities, protecting the environment, and fostering a culture of honesty, cooperation, and social justice for all residents of Barangay Anislag','- Good Governance: To maintain transparency, accountability, and efficiency in all administrative transactions.\n- Safety and Security: To ensure a peaceful community by strengthening peace and order programs, reducing crime, and improving disaster preparedness.\n- Economic Empowerment: To alleviate poverty by providing livelihood training, supporting local entrepreneurs, and promoting investment opportunities.',NULL,NULL,NULL,'anislag_directory','2026-05-14 03:42:31','2026-05-16 10:24:13');
/*!40000 ALTER TABLE `barangays` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `documenttypes`
--

DROP TABLE IF EXISTS `documenttypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documenttypes` (
  `document_type_id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`document_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documenttypes`
--

LOCK TABLES `documenttypes` WRITE;
/*!40000 ALTER TABLE `documenttypes` DISABLE KEYS */;
INSERT INTO `documenttypes` VALUES (1,'CL','Barangay Clearance'),(2,'BP','Barangay Business Permit'),(3,'IN','Certificate of Indigency'),(4,'CD','Cedula');
/*!40000 ALTER TABLE `documenttypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `post_id` int NOT NULL AUTO_INCREMENT,
  `resident_account_id` int DEFAULT NULL,
  `post_type_id` int DEFAULT NULL,
  `barangay_id` int DEFAULT NULL,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `content` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `privacy` tinyint(1) DEFAULT '0',
  `as_barangay_admin` tinyint(1) DEFAULT '0',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`post_id`),
  KEY `resident_account_id` (`resident_account_id`),
  KEY `post_type_id` (`post_type_id`),
  KEY `barangay_id` (`barangay_id`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`resident_account_id`) REFERENCES `residentaccounts` (`resident_account_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `posts_ibfk_2` FOREIGN KEY (`post_type_id`) REFERENCES `posttypes` (`post_type_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `posts_ibfk_3` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
INSERT INTO `posts` VALUES (1,2,6,NULL,'Rock- shining shimmering','2 pcs of rock, 1200 pesos per piece',NULL,0,'2026-05-15 07:20:12','2026-05-15 07:20:12'),(2,4,5,NULL,'Secretary Position','Looking for a pretty girl secretary',NULL,0,'2026-05-16 02:02:22','2026-05-16 02:02:22'),(3,2,2,NULL,'Zumba','Zumba Fitness. \r\nWednesday.\r\nSee you all! :>',NULL,1,'2026-05-16 03:02:51','2026-05-16 03:02:51'),(4,2,2,NULL,'Feeding Program','Good day!\r\nWe will be having a feeding program today.',NULL,1,'2026-05-16 08:59:43','2026-05-16 08:59:43'),(5,2,6,NULL,'Bike for sale','blah blahhhhhhhhh',NULL,0,'2026-05-16 10:30:55','2026-05-16 10:30:55');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posttypes`
--

DROP TABLE IF EXISTS `posttypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posttypes` (
  `post_type_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY (`post_type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posttypes`
--

LOCK TABLES `posttypes` WRITE;
/*!40000 ALTER TABLE `posttypes` DISABLE KEYS */;
INSERT INTO `posttypes` VALUES (2,'Announcement'),(3,'Advisory'),(4,'Help'),(5,'Job Listing'),(6,'For Sale'),(7,'Health Service');
/*!40000 ALTER TABLE `posttypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `puroks`
--

DROP TABLE IF EXISTS `puroks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `puroks` (
  `purok_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`purok_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `puroks`
--

LOCK TABLES `puroks` WRITE;
/*!40000 ALTER TABLE `puroks` DISABLE KEYS */;
INSERT INTO `puroks` VALUES (1,'Purok 1','2026-05-14 03:40:31','2026-05-14 03:40:31'),(2,'Purok 2','2026-05-14 03:40:31','2026-05-14 03:40:31'),(3,'Purok 3','2026-05-14 03:40:31','2026-05-14 03:40:31'),(4,'Purok 4','2026-05-14 03:40:31','2026-05-14 03:40:31'),(5,'Purok 5','2026-05-14 03:40:31','2026-05-14 03:40:31'),(6,'Purok 6','2026-05-14 03:40:31','2026-05-14 03:40:31');
/*!40000 ALTER TABLE `puroks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `residentaccounts`
--

DROP TABLE IF EXISTS `residentaccounts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `residentaccounts` (
  `resident_account_id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `middle_initial` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `last_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `suffix` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `forgot_password_code` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `forgot_password_code_expire` datetime DEFAULT NULL,
  `privacy` tinyint(1) DEFAULT '0',
  `status` int DEFAULT '1',
  `profile_image_link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `cover_image_link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `directory` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `bio` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `barangay_role_id` int DEFAULT NULL,
  `purok_id` int DEFAULT NULL,
  PRIMARY KEY (`resident_account_id`),
  KEY `barangay_role_id` (`barangay_role_id`),
  KEY `fk_purok` (`purok_id`),
  CONSTRAINT `fk_purok` FOREIGN KEY (`purok_id`) REFERENCES `puroks` (`purok_id`),
  CONSTRAINT `residentaccounts_ibfk_1` FOREIGN KEY (`barangay_role_id`) REFERENCES `barangayroles` (`barangay_role_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `residentaccounts`
--

LOCK TABLES `residentaccounts` WRITE;
/*!40000 ALTER TABLE `residentaccounts` DISABLE KEYS */;
INSERT INTO `residentaccounts` VALUES (1,'Jevah','B','Montas',NULL,'jevahrea@gmail.com','PASTE_BCRYPT_HASH_HERE',NULL,NULL,1,1,NULL,NULL,'anislag_admin_directory',NULL,'2026-05-14 03:48:31','2026-05-14 03:48:31',1,NULL),(2,'Bato',NULL,'Dela Rosa',NULL,'bato@gmail.com','$2a$08$yk6lmzbKgkmpkcN.g7pTkuAxNgLYp631AmgUAFPmo1sDJ/dQ2wuee',NULL,NULL,0,1,NULL,NULL,'4cteKrBM9SpZIJN6',NULL,'2026-05-14 04:36:07','2026-05-15 07:13:26',3,NULL),(3,'Angelo',NULL,'Agawa',NULL,'angelo@gmail.com','$2a$08$VD1Sr6oSWceh7n4JnMWsCOzWteZWlNV0oW7Pgx8SVSGIbD03.KIjq',NULL,NULL,0,1,NULL,NULL,'0auESGROiLxpEOLz',NULL,'2026-05-15 06:18:22','2026-05-15 07:22:49',2,NULL),(4,'Bongbong','B.','Marcos','Jr.','marcos@gmail.com','$2a$08$su6BAqa5kaV7wtppf7nPT.Ri6x9NS4w7A9LF8HHVguAlgcNyiLB7W',NULL,NULL,0,1,NULL,NULL,'B0n0JpNf0NEAKMzK',NULL,'2026-05-16 02:00:31','2026-05-16 10:31:52',2,NULL);
/*!40000 ALTER TABLE `residentaccounts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `residentdetails`
--

DROP TABLE IF EXISTS `residentdetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `residentdetails` (
  `sex` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `birthdate` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `age` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `home_address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `contact_number` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `occupation` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `resident_account_id` int DEFAULT NULL,
  `purok_id` int DEFAULT NULL,
  KEY `resident_account_id` (`resident_account_id`),
  KEY `purok_id` (`purok_id`),
  CONSTRAINT `residentdetails_ibfk_1` FOREIGN KEY (`resident_account_id`) REFERENCES `residentaccounts` (`resident_account_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `residentdetails_ibfk_2` FOREIGN KEY (`purok_id`) REFERENCES `puroks` (`purok_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `residentdetails`
--

LOCK TABLES `residentdetails` WRITE;
/*!40000 ALTER TABLE `residentdetails` DISABLE KEYS */;
/*!40000 ALTER TABLE `residentdetails` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-21 22:26:42
