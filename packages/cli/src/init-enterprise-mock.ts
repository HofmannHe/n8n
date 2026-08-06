/**
 * 企业版模拟初始化器
 *
 * 此文件在应用启动时自动检查并启用企业版功能模拟
 * 仅在开发和测试环境中生效
 */

import { Container } from '@n8n/di';
import { License } from '@/license';
import { enableEnterpriseMock, EnterpriseLicenseMocker } from '@/license-mock-enterprise';

/**
 * 在许可证初始化后自动启用企业版模拟
 */
export async function initEnterpriseMock(): Promise<void> {

	try {
		const license = Container.get(License);

		// 等待许可证初始化完成
		if (!license) {
			console.warn('[ENTERPRISE MOCK] License service not available');
			return;
		}

		// 启用企业版模拟
		enableEnterpriseMock(license);

	} catch (error) {
		console.error('[ENTERPRISE MOCK] Failed to enable enterprise mock:', error);
	}
}

