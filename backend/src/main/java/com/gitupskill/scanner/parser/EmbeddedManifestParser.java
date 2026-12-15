package com.gitupskill.scanner.parser;

import com.gitupskill.domain.ArtifactType;
import com.gitupskill.domain.DetectedSkillSignal;
import com.gitupskill.scanner.ArtifactFile;
import com.gitupskill.scanner.ArtifactParser;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Parses embedded firmware manifests (PlatformIO, ESP-IDF, Zephyr, STM32CubeMX, Mbed)
 * for bare-metal/HAL and RTOS firmware signals.
 */
@Component
public class EmbeddedManifestParser implements ArtifactParser {

    @Override
    public ArtifactType artifactType() {
        return ArtifactType.EMBEDDED_MANIFEST;
    }

    @Override
    public boolean supportsPath(String normalizedPath) {
        if (normalizedPath == null) {
            return false;
        }
        String lower = normalizedPath.toLowerCase(Locale.ROOT);
        if (lower.contains("node_modules/") || lower.contains("/.git/")) {
            return false;
        }
        String fileName = lower.contains("/") ? lower.substring(lower.lastIndexOf('/') + 1) : lower;
        return fileName.equals("platformio.ini")
                || fileName.equals("sdkconfig")
                || fileName.startsWith("sdkconfig.")
                || fileName.equals("idf_component.yml")
                || fileName.equals("prj.conf")
                || fileName.equals("west.yml")
                || fileName.endsWith(".ioc")
                || fileName.equals("mbed_app.json");
    }

    @Override
    public List<DetectedSkillSignal> parse(ArtifactFile file) {
        if (file == null || file.content() == null || file.content().isBlank()) {
            return List.of();
        }

        String normalizedPath = file.filePath().replace('\\', '/');
        String lowerPath = normalizedPath.toLowerCase(Locale.ROOT);
        String fileName = lowerPath.contains("/")
                ? lowerPath.substring(lowerPath.lastIndexOf('/') + 1)
                : lowerPath;
        String lower = file.content().toLowerCase(Locale.ROOT);

        List<DetectedSkillSignal> signals = new ArrayList<>();

        int baseBonus = 25;
        if (fileName.equals("platformio.ini")) {
            baseBonus = lower.contains("[env:") ? 45 : 25;
        } else if (fileName.equals("sdkconfig") || fileName.startsWith("sdkconfig.")) {
            baseBonus = containsAny(lower, "config_idf_target", "config_esp") ? 45 : 30;
        } else if (fileName.equals("prj.conf") || fileName.equals("west.yml")) {
            baseBonus = 45;
        } else if (fileName.equals("idf_component.yml")) {
            baseBonus = 40;
        } else if (fileName.endsWith(".ioc")) {
            baseBonus = containsAny(lower, "stm32", "mcu", "cubemx") ? 40 : 25;
        } else if (fileName.equals("mbed_app.json")) {
            baseBonus = 35;
        }

        boolean hasHardwareHint = containsAny(lower,
                "esp32", "stm32", "nrf5", "nrf52", "arduino", "pico", "rp2040", "avr",
                "msp430", "cortex-m", "riscv", "xtensa", "freertos", "zephyr", "mbed");
        int embeddedBonus = baseBonus + (hasHardwareHint ? 20 : 0);
        signals.add(signal("embedded-c", file, 230, embeddedBonus,
                "Embedded firmware project manifest (" + fileName + ")"));

        boolean rtosConfig = fileName.equals("prj.conf") || fileName.equals("west.yml");
        boolean rtosHint = containsAny(lower,
                "freertos", "zephyr", "espidf", "esp-idf", "idf_component",
                "cmsis-rtos", "rt-thread", "nuttx", "threadx", "config_freertos");
        if (fileName.equals("platformio.ini") && containsAny(lower, "framework = espidf", "framework = zephyr", "framework=espidf", "framework=zephyr", "framework = freertos")) {
            rtosHint = true;
        }
        if ((fileName.equals("sdkconfig") || fileName.startsWith("sdkconfig.")) && containsAny(lower, "esp", "freertos", "idf")) {
            rtosHint = true;
        }
        if (rtosConfig || rtosHint) {
            int rtosBonus = containsAny(lower, "freertos", "zephyr", "config_freertos", "config_zephyr") ? 50 : 35;
            signals.add(signal("embedded-rtos", file, 270, rtosBonus,
                    "RTOS / real-time firmware configuration (" + fileName + ")"));
        }

        return signals;
    }

    private boolean containsAny(String haystack, String... needles) {
        for (String needle : needles) {
            if (haystack.contains(needle)) {
                return true;
            }
        }
        return false;
    }

    private DetectedSkillSignal signal(String skillId, ArtifactFile file, int base, int bonus, String summary) {
        return new DetectedSkillSignal(
                skillId, file.repositoryName(), file.filePath(), ArtifactType.EMBEDDED_MANIFEST, base, bonus, summary);
    }
}
