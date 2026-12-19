using System.Collections.Immutable;

using Microsoft.Extensions.Caching.Hybrid;

using InvestmentPortfolioTracker.Core.Investments;
using InvestmentPortfolioTracker.Domain.Money;

namespace InvestmentPortfolioTracker.Infrastructure.Investments;

internal sealed class CachedForexApiClient : IForexApiClient
{
	private readonly HybridCache cache;
	private readonly IForexApiClient forexApiClient;
	private readonly RateRepository rateRepository;

	internal CachedForexApiClient(
		HybridCache cache,
		IForexApiClient forexApiClient,
		RateRepository rateRepository)
	{
		this.cache = cache;
		this.forexApiClient = forexApiClient;
		this.rateRepository = rateRepository;
	}

	public async Task<IReadOnlyDictionary<DateOnly, decimal>> GetForexRatesAsync(
		Currency from,
		Currency to,
		CancellationToken cancellationToken)
	{
		if (from == to)
		{
			return ImmutableDictionary<DateOnly, decimal>.Empty;
		}

		return await this.cache.GetOrCreateAsync(
			CacheKeyExtensions.ForexRatesKey(from, to),
			async entry => await this.rateRepository.GetOrFetchRatesAsync(
				$"{from}{to}",
				RateType.Forex,
				async ct => await this.forexApiClient.GetForexRatesAsync(from, to, ct),
				cancellationToken),
			cancellationToken: cancellationToken);
	}

	public async Task<decimal> GetOnOrBeforeForexRateAsync(
		Currency from,
		Currency to,
		DateOnly date,
		CancellationToken cancellationToken)
	{
		if (from == to)
		{
			return 1m;
		}

		return await this.cache.GetOrCreateAsync(
			CacheKeyExtensions.ForexOnOrBeforeRateKey(from, to, date),
			async entry => await this.GetOnOrBeforeForexRateInternalAsync(from, to, date, cancellationToken),
			cancellationToken: cancellationToken);
	}

	private async Task<decimal> GetOnOrBeforeForexRateInternalAsync(
		Currency fromCurrency,
		Currency toCurrency,
		DateOnly date,
		CancellationToken cancellationToken)
	{
		var rates = await this.GetForexRatesAsync(
			fromCurrency,
			toCurrency,
			cancellationToken);

		return rates.GetOnOrBeforeValue(date);
	}
}
