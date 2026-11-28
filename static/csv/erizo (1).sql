-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 18-11-2026 a las 18:55:14
-- Versión del servidor: 8.0.46
-- Versión de PHP: 7.4.9

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `erizopet`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `erizo`
--

CREATE TABLE `erizo` (
  `id_erizo` int NOT NULL,
  `id_usuario` int NOT NULL,
  `nombre` varchar(100) COLLATE utf32_spanish_ci NOT NULL,
  `color` varchar(30) COLLATE utf32_spanish_ci NOT NULL,
  `sexo` varchar(20) COLLATE utf32_spanish_ci NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `precio` float NOT NULL,
  `estado` varchar(20) COLLATE utf32_spanish_ci NOT NULL,
  `imagen` varchar(20) COLLATE utf32_spanish_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf32 COLLATE=utf32_spanish_ci;

--
-- Volcado de datos para la tabla `erizo`
--

INSERT INTO `erizo` (`id_erizo`, `id_usuario`, `nombre`, `color`, `sexo`, `fecha_nacimiento`, `precio`, `estado`, `imagen`) VALUES
(1, 5, 'Toby', 'Chocolate', 'Hembra', '2026-09-05', 954.16, 'Vendido', 'Erizo_Choco_01.jpg'),
(2, 5, 'Bruno', 'Albino', 'Macho', '2026-09-06', 1660.81, 'Reservado', 'Erizo_Albino_02.jpg'),
(3, 4, 'Simba', 'Albino', 'Hembra', '2026-09-04', 1758.8, 'Vendido', 'Erizo_Albino_03.jpg'),
(4, 1, 'Lola', 'Pinto', 'Macho', '2026-05-26', 2101.9, 'Vendido', 'Erizo_Pinto_04.jpg'),
(5, 2, 'Espina', 'Canela', 'Hembra', '2026-09-29', 1042.1, 'Disponible', 'Erizo_Canela_05.jpg'),
(6, 3, 'Mochi', 'Albino', 'Hembra', '2026-06-09', 1751.65, 'Vendido', 'Erizo_Albino_06.jpg'),
(7, 3, 'Churro', 'Pinto', 'Hembra', '2026-08-25', 1536.21, 'Disponible', 'Erizo_Pinto_07.jpg'),
(8, 5, 'Bambi', 'Canela', 'Macho', '2026-04-18', 1914.59, 'Reservado', 'Erizo_Canela_08.jpg'),
(9, 3, 'Tango', 'Pinto', 'Hembra', '2026-08-04', 2366.57, 'Reservado', 'Erizo_Pinto_09.jpg'),
(10, 1, 'Bolita', 'Albino', 'Hembra', '2026-09-11', 1748.32, 'Disponible', 'Erizo_Albino_10.jpg'),
(11, 5, 'Gala', 'Chocolate', 'Hembra', '2026-03-23', 1545.37, 'Disponible', 'Erizo_Choco_11.jpg'),
(12, 4, 'Choco', 'Albino', 'Macho', '2026-09-06', 2232.15, 'Disponible', 'Erizo_Albino_12.jpg'),
(13, 4, 'Pinchos', 'Chocolate', 'Hembra', '2026-08-09', 964.33, 'Disponible', 'Erizo_Choco_13.jpg'),
(14, 5, 'Odie', 'Albino', 'Macho', '2026-03-20', 800.36, 'Vendido', 'Erizo_Albino_14.jpg'),
(15, 1, 'Pimienta', 'Canela', 'Macho', '2026-06-07', 1005.39, 'Vendido', 'Erizo_Canela_15.jpg'),
(16, 5, 'Canelo', 'Chocolate', 'Hembra', '2026-04-21', 808.72, 'Vendido', 'Erizo_Choco_16.jpg'),
(17, 2, 'Hugo', 'Albino', 'Macho', '2026-05-26', 1604.07, 'Vendido', 'Erizo_Albino_17.jpg'),
(18, 2, 'Nieve', 'Pinto', 'Hembra', '2026-03-16', 1510.22, 'Disponible', 'Erizo_Pinto_18.jpg'),
(19, 2, 'Luna', 'Pinto', 'Hembra', '2026-08-30', 1463.69, 'Vendido', 'Erizo_Pinto_19.jpg'),
(20, 4, 'Nube', 'Sal y pimienta', 'Hembra', '2026-02-08', 2430, 'Disponible', 'Erizo_SalPim_20.jpg'),
(21, 1, 'Coco', 'Canela', 'Hembra', '2026-07-31', 2388.72, 'Disponible', 'Erizo_Canela_21.jpg'),
(22, 4, 'Trufa', 'Pinto', 'Hembra', '2026-07-18', 1960.75, 'Disponible', 'Erizo_Pinto_22.jpg'),
(23, 2, 'Pepe', 'Canela', 'Hembra', '2026-09-27', 1771.75, 'Disponible', 'Erizo_Canela_23.jpg'),
(24, 4, 'Max', 'Pinto', 'Macho', '2026-09-11', 1859.68, 'Vendido', 'Erizo_Pinto_24.jpg'),
(25, 2, 'Rufo', 'Sal y pimienta', 'Macho', '2026-08-24', 858.06, 'Disponible', 'Erizo_SalPim_25.jpg'),
(26, 2, 'Panchito', 'Pinto', 'Macho', '2026-09-20', 2275.76, 'Reservado', 'Erizo_Pinto_26.jpg'),
(27, 5, 'Perla', 'Canela', 'Macho', '2026-05-23', 2135.2, 'Disponible', 'Erizo_Canela_27.jpg'),
(28, 5, 'Rayo', 'Sal y pimienta', 'Macho', '2026-08-19', 1263.77, 'Reservado', 'Erizo_SalPim_28.jpg'),
(29, 2, 'Chispa', 'Canela', 'Hembra', '2026-07-07', 1118.24, 'Disponible', 'Erizo_Canela_29.jpg'),
(30, 2, 'Ãmbar', 'Albino', 'Hembra', '2026-09-01', 1289.04, 'Disponible', 'Erizo_Albino_30.jpg'),
(31, 5, 'Tuna', 'Pinto', 'Hembra', '2026-09-16', 1004.18, 'Disponible', 'Erizo_Pinto_31.jpg'),
(32, 1, 'Fiona', 'Canela', 'Macho', '2026-05-30', 808.34, 'Reservado', 'Erizo_Canela_32.jpg'),
(33, 3, 'Rocky', 'Chocolate', 'Hembra', '2026-05-05', 2434.04, 'Disponible', 'Erizo_Choco_33.jpg'),
(34, 3, 'Sonic', 'Chocolate', 'Macho', '2026-03-29', 1855.33, 'Vendido', 'Erizo_Choco_34.jpg'),
(35, 5, 'Oreo', 'Pinto', 'Macho', '2026-07-01', 1756.81, 'Disponible', 'Erizo_Pinto_35.jpg'),
(36, 2, 'Kira', 'Canela', 'Hembra', '2026-03-22', 2423.29, 'Disponible', 'Erizo_Canela_36.jpg'),
(37, 1, 'Miel', 'Canela', 'Hembra', '2026-05-06', 1898.11, 'Vendido', 'Erizo_Canela_37.jpg'),
(38, 3, 'Copito', 'Chocolate', 'Hembra', '2026-03-05', 1294.76, 'Disponible', 'Erizo_Choco_38.jpg'),
(39, 3, 'Cleo', 'Chocolate', 'Hembra', '2026-03-05', 823.58, 'Reservado', 'Erizo_Choco_39.jpg'),
(40, 3, 'Dulce', 'Canela', 'Macho', '2026-03-22', 1199.88, 'Disponible', 'Erizo_Canela_40.jpg'),
(41, 5, 'Nacho', 'Canela', 'Hembra', '2026-07-12', 2125.59, 'Vendido', 'Erizo_Canela_41.jpg'),
(42, 5, 'Ginger', 'Canela', 'Hembra', '2026-07-12', 1833.24, 'Reservado', 'Erizo_Canela_42.jpg'),
(43, 3, 'Maple', 'Albino', 'Macho', '2026-08-11', 2264.21, 'Reservado', 'Erizo_Albino_43.jpg'),
(44, 4, 'Tigre', 'Chocolate', 'Hembra', '2026-03-02', 2050.16, 'Disponible', 'Erizo_Choco_44.jpg'),
(45, 1, 'Mora', 'Chocolate', 'Hembra', '2026-06-29', 2036.12, 'Disponible', 'Erizo_Choco_45.jpg'),
(46, 3, 'Pixel', 'Albino', 'Hembra', '2026-02-11', 1721.67, 'Disponible', 'Erizo_Albino_46.jpg'),
(47, 1, 'Nina', 'Pinto', 'Macho', '2026-03-30', 1075.61, 'Disponible', 'Erizo_Pinto_47.jpg'),
(48, 3, 'Zorro', 'Canela', 'Macho', '2026-08-01', 1814.82, 'Disponible', 'Erizo_Canela_48.jpg'),
(49, 4, 'Fresa', 'Albino', 'Macho', '2026-08-02', 1506.01, 'Disponible', 'Erizo_Albino_49.jpg'),
(50, 1, 'Kiwi', 'Albino', 'Macho', '2026-04-06', 1111.89, 'Vendido', 'Erizo_Albino_50.jpg');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `erizo`
--
ALTER TABLE `erizo`
  ADD PRIMARY KEY (`id_erizo`),
  ADD KEY `id_usuario` (`id_usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `erizo`
--
ALTER TABLE `erizo`
  MODIFY `id_erizo` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
