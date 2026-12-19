FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish src/InvestmentPortfolioTracker.Api -c Release -o /out --no-self-contained

FROM mcr.microsoft.com/dotnet/aspnet:11.0
RUN --mount=type=cache,target=/var/lib/apt/lists,sharing=locked \
    apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && install -d -o app -g app /data
WORKDIR /app
COPY --from=build /out .
USER app
EXPOSE 8080
ENTRYPOINT ["dotnet", "InvestmentPortfolioTracker.Api.dll"]
